import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Star, MapPin, ExternalLink, Navigation } from "lucide-react";

interface ResultCardProps {
  result: {
    id: number;
    name: string;
    description: string;
    category: string;
    location: string;
    rating?: number;
    image?: string;
    isHalal?: boolean;
    priceRange?: string;
  };
}

export const ResultCard = ({ result }: ResultCardProps) => {
  const getCategoryColor = (category: string) => {
    switch (category.toLowerCase()) {
      case 'restaurant':
        return 'bg-orange-500/10 text-orange-600 border-orange-500/20';
      case 'attraction':
        return 'bg-blue-500/10 text-blue-600 border-blue-500/20';
      case 'accommodation':
        return 'bg-green-500/10 text-green-600 border-green-500/20';
      case 'entertainment':
        return 'bg-purple-500/10 text-purple-600 border-purple-500/20';
      default:
        return 'bg-gray-500/10 text-gray-600 border-gray-500/20';
    }
  };

  const openMaps = () => {
    const encodedLocation = encodeURIComponent(`${result.name} ${result.location}`);
    window.open(`https://www.google.com/maps/search/${encodedLocation}`, '_blank');
  };

  const openPlace = () => {
    const encodedName = encodeURIComponent(result.name);
    window.open(`https://www.google.com/search?q=${encodedName}`, '_blank');
  };

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
      {result.image && (
        <div className="aspect-video overflow-hidden">
          <img
            src={result.image}
            alt={result.name}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          />
        </div>
      )}
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h3 className="font-semibold text-lg leading-tight mb-2">{result.name}</h3>
            <div className="flex items-center gap-2 mb-2">
              <Badge className={getCategoryColor(result.category)}>
                {result.category}
              </Badge>
              {result.isHalal && (
                <Badge className="bg-emerald-500/10 text-emerald-600 border-emerald-500/20">
                  Halal
                </Badge>
              )}
              {result.priceRange && (
                <Badge variant="outline" className="text-xs">
                  {result.priceRange}
                </Badge>
              )}
            </div>
          </div>
          {result.rating && (
            <div className="flex items-center gap-1 text-sm">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span className="font-medium">{result.rating}</span>
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
          {result.description}
        </p>
        <div className="flex items-center gap-1 text-sm text-muted-foreground mb-4">
          <MapPin className="w-4 h-4" />
          <span className="truncate">{result.location}</span>
        </div>
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            size="sm" 
            onClick={openMaps}
            className="flex-1"
          >
            <Navigation className="w-4 h-4 mr-1" />
            Directions
          </Button>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={openPlace}
            className="flex-1"
          >
            <ExternalLink className="w-4 h-4 mr-1" />
            Learn More
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};