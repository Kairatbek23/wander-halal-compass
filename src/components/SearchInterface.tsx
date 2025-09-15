import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Search, MapPin, Utensils, Camera, Bed, Music } from "lucide-react";

interface SearchInterfaceProps {
  onSearch: (query: string, location: string) => void;
  isLoading?: boolean;
  disabled?: boolean;
}

export const SearchInterface = ({ onSearch, isLoading, disabled }: SearchInterfaceProps) => {
  const [query, setQuery] = useState("");
  const [location, setLocation] = useState("");

  const quickSearches = [
    { icon: Utensils, label: "Restaurants", query: "restaurants" },
    { icon: Camera, label: "Attractions", query: "tourist attractions" },
    { icon: Bed, label: "Hotels", query: "accommodations" },
    { icon: Music, label: "Entertainment", query: "entertainment" },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim() && location.trim()) {
      onSearch(query.trim(), location.trim());
    }
  };

  const handleQuickSearch = (searchQuery: string) => {
    if (location.trim()) {
      onSearch(searchQuery, location.trim());
    }
  };

  return (
    <Card className="mb-8">
      <CardContent className="p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="query">What are you looking for?</Label>
              <Input
                id="query"
                placeholder="e.g., halal restaurants, museums, hotels..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                disabled={disabled}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="location">
                <MapPin className="inline w-4 h-4 mr-1" />
                Location
              </Label>
              <Input
                id="location"
                placeholder="e.g., New York, London, Tokyo..."
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                disabled={disabled}
              />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-end">
            <div className="flex-1">
              <Label className="text-sm text-muted-foreground">Quick searches:</Label>
              <div className="flex flex-wrap gap-2 mt-2">
                {quickSearches.map((item) => (
                  <Button
                    key={item.query}
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => handleQuickSearch(item.query)}
                    disabled={disabled || !location.trim()}
                    className="text-xs"
                  >
                    <item.icon className="w-3 h-3 mr-1" />
                    {item.label}
                  </Button>
                ))}
              </div>
            </div>
            <Button 
              type="submit" 
              size="lg" 
              className="w-full sm:w-auto"
              disabled={disabled || isLoading}
            >
              <Search className="mr-2 h-4 w-4" />
              {isLoading ? "Searching..." : "Search"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};