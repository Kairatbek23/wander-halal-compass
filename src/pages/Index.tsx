import { useState } from "react";
import { SearchInterface } from "@/components/SearchInterface";
import { ResultCard } from "@/components/ResultCard";
import { ApiKeyInput } from "@/components/ApiKeyInput";
import { useOpenAI } from "@/hooks/useOpenAI";
import heroImage from "@/assets/hero-image.jpg";

const Index = () => {
  const [results, setResults] = useState<any[]>([]);
  const [apiKey, setApiKey] = useState("");
  const { generateRecommendations, isLoading, error } = useOpenAI();

  const handleSearch = async (query: string, location: string) => {
    if (!apiKey) {
      return;
    }

    const response = await generateRecommendations(query, location, apiKey);
    if (response?.recommendations) {
      // Transform OpenAI response to match our component format
      const transformedResults = response.recommendations.map((rec, index) => ({
        id: index + 1,
        name: rec.name,
        description: rec.description,
        category: rec.category,
        location: rec.location,
        rating: rec.rating || 4.0,
        isHalal: rec.isHalal,
        priceRange: rec.priceRange,
        image: `https://images.unsplash.com/photo-${1500000000000 + index}?w=300&h=200&fit=crop&auto=format`
      }));
      setResults(transformedResults);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/40 to-background" />
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
            Discover Amazing Places
          </h1>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto">
            Find the best restaurants, attractions, accommodations, and entertainment around the world. 
            Specialized in halal dining options.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <main className="relative z-10">
        <div className="container mx-auto px-4 py-8">
          <ApiKeyInput onApiKeySet={setApiKey} />
          <SearchInterface onSearch={handleSearch} isLoading={isLoading} disabled={!apiKey} />
          
          {error && (
            <div className="mb-6 p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
              <p className="text-destructive">{error}</p>
            </div>
          )}
          
          {results.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold mb-6">Search Results</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {results.map((result) => (
                  <ResultCard key={result.id} result={result} />
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
    </div>
  );
};

export default Index;