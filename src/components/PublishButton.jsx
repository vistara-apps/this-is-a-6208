import React, { useState } from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Loader2, Send, CheckCircle } from 'lucide-react';

export function PublishButton({ 
  variant, 
  platform, 
  onPublish, 
  disabled = false,
  published = false 
}) {
  const [isPublishing, setIsPublishing] = useState(false);

  const handlePublish = async () => {
    if (disabled || published || isPublishing) return;
    
    setIsPublishing(true);
    try {
      await onPublish?.(variant, platform);
    } finally {
      setIsPublishing(false);
    }
  };

  if (published) {
    return (
      <Badge variant="accent" className="flex items-center space-x-1">
        <CheckCircle className="h-3 w-3" />
        <span>Published to {platform}</span>
      </Badge>
    );
  }

  return (
    <Button
      onClick={handlePublish}
      disabled={disabled || isPublishing}
      size="sm"
      variant={platform === 'instagram' ? 'default' : 'outline'}
      className="flex items-center space-x-2"
    >
      {isPublishing ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : (
        <Send className="h-4 w-4" />
      )}
      <span>
        Post to {platform === 'instagram' ? 'Instagram' : 'TikTok'}
      </span>
    </Button>
  );
}