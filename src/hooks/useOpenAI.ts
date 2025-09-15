import { useState } from "react";

interface OpenAIResponse {
  recommendations: {
    name: string;
    description: string;
    category: string;
    location: string;
    rating?: number;
    priceRange?: string;
    isHalal?: boolean;
  }[];
}

export const useOpenAI = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generateRecommendations = async (
    query: string,
    location: string,
    apiKey: string
  ): Promise<OpenAIResponse | null> => {
    if (!apiKey) {
      setError("OpenAI API key is required");
      return null;
    }

    setIsLoading(true);
    setError(null);

    try {
      const systemPrompt = `You are a travel assistant specializing in local recommendations. 
      Return recommendations in JSON format with this exact structure:
      {
        "recommendations": [
          {
            "name": "Place Name",
            "description": "Brief description",
            "category": "restaurant|attraction|accommodation|entertainment",
            "location": "Address or area",
            "rating": 4.5,
            "priceRange": "$|$$|$$$|$$$$",
            "isHalal": true/false (only for restaurants, null otherwise)
          }
        ]
      }
      
      Provide 5-8 relevant recommendations. If the user asks for halal food, prioritize halal restaurants and set isHalal to true.`;

      const userPrompt = `Find ${query} in ${location}. Provide specific, real places with accurate information.`;

      const response = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "gpt-4",
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: userPrompt }
          ],
          temperature: 0.7,
          max_tokens: 1500,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error?.message || "Failed to get recommendations");
      }

      const data = await response.json();
      const content = data.choices[0]?.message?.content;

      if (!content) {
        throw new Error("No response from OpenAI");
      }

      // Parse the JSON response
      const parsedResponse = JSON.parse(content);
      return parsedResponse;

    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "An error occurred";
      setError(errorMessage);
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  return {
    generateRecommendations,
    isLoading,
    error,
  };
};