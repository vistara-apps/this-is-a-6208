import React, { useState } from 'react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Share2, Heart, MessageCircle, Eye, ExternalLink, Loader2 } from 'lucide-react';
import { formatMetrics } from '../lib/utils';

export function AdVariantCard({ 
  variant, 
  onPost, 
  isPosting = false, 
  posted = false,
  metrics = null 
}) {
  const [isGenerating, setIsGenerating] = useState(false);

  if (!variant) {
    return (
      <Card className="animate-pulse">
        <CardHeader>
          <div className="h-4 bg-muted rounded w-3/4" />
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="h-48 bg-muted rounded" />
            <div className="h-4 bg-muted rounded" />
            <div className="h-4 bg-muted rounded w-2/3" />
          </div>
        </CardContent>
      </Card>
    );
  }

  const handlePost = async (platform) => {
    setIsGenerating(true);
    try {
      await onPost?.(variant, platform);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <Card className="group hover:shadow-lg transition-all duration-200 hover:scale-[1.02]">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">{variant.platform} Ad</CardTitle>
          <Badge variant="secondary">{variant.style}</Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Visual Preview */}
        {variant.visualUrl && (
          <div className="relative overflow-hidden rounded-lg">
            <img
              src={variant.visualUrl}
              alt="Ad visual"
              className="w-full h-48 object-cover"
            />
            {posted && (
              <div className="absolute top-2 right-2">
                <Badge variant="accent">Posted</Badge>
              </div>
            )}
          </div>
        )}

        {/* Ad Copy */}
        <div className="space-y-2">
          <div>
            <p className="text-sm font-medium text-muted-foreground">Hook</p>
            <p className="text-sm">{variant.hook}</p>
          </div>
          
          <div>
            <p className="text-sm font-medium text-muted-foreground">Description</p>
            <p className="text-sm">{variant.description}</p>
          </div>
          
          <div>
            <p className="text-sm font-medium text-muted-foreground">Call to Action</p>
            <p className="text-sm font-semibold">{variant.cta}</p>
          </div>

          {variant.hashtags && variant.hashtags.length > 0 && (
            <div className="flex flex-wrap gap-1 pt-2">
              {variant.hashtags.map((tag, index) => (
                <Badge key={index} variant="outline" className="text-xs">
                  {tag}
                </Badge>
              ))}
            </div>
          )}
        </div>

        {/* Performance Metrics */}
        {metrics && (
          <div className="grid grid-cols-2 gap-2 pt-2 border-t">
            <div className="flex items-center space-x-1">
              <Eye className="h-4 w-4 text-blue-400" />
              <Badge variant="views" className="text-xs">
                {formatMetrics(metrics.views)}
              </Badge>
            </div>
            <div className="flex items-center space-x-1">
              <Heart className="h-4 w-4 text-red-400" />
              <Badge variant="likes" className="text-xs">
                {formatMetrics(metrics.likes)}
              </Badge>
            </div>
            <div className="flex items-center space-x-1">
              <MessageCircle className="h-4 w-4 text-green-400" />
              <Badge variant="comments" className="text-xs">
                {formatMetrics(metrics.comments)}
              </Badge>
            </div>
            <div className="flex items-center space-x-1">
              <Share2 className="h-4 w-4 text-purple-400" />
              <Badge variant="outline" className="text-xs">
                {formatMetrics(metrics.shares || 0)}
              </Badge>
            </div>
          </div>
        )}
      </CardContent>

      <CardFooter className="pt-3">
        {posted ? (
          <div className="flex items-center justify-between w-full">
            <span className="text-sm text-muted-foreground">
              Posted successfully
            </span>
            {variant.postUrl && (
              <Button variant="outline" size="sm" asChild>
                <a href={variant.postUrl} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="h-4 w-4 mr-1" />
                  View Post
                </a>
              </Button>
            )}
          </div>
        ) : (
          <div className="flex space-x-2 w-full">
            <Button
              variant="outline"
              size="sm"
              className="flex-1"
              onClick={() => handlePost('instagram')}
              disabled={isPosting || isGenerating}
            >
              {isGenerating ? (
                <Loader2 className="h-4 w-4 mr-1 animate-spin" />
              ) : null}
              Instagram
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="flex-1"
              onClick={() => handlePost('tiktok')}
              disabled={isPosting || isGenerating}
            >
              {isGenerating ? (
                <Loader2 className="h-4 w-4 mr-1 animate-spin" />
              ) : null}
              TikTok
            </Button>
          </div>
        )}
      </CardFooter>
    </Card>
  );
}