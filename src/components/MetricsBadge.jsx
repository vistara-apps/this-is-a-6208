import React from 'react';
import { Badge } from './ui/badge';
import { Eye, Heart, MessageCircle, Share2 } from 'lucide-react';
import { formatMetrics } from '../lib/utils';

export function MetricsBadge({ type, value, className }) {
  const configs = {
    views: {
      icon: Eye,
      variant: 'views',
      color: 'text-blue-400'
    },
    likes: {
      icon: Heart,
      variant: 'likes',
      color: 'text-red-400'
    },
    comments: {
      icon: MessageCircle,
      variant: 'comments',
      color: 'text-green-400'
    },
    shares: {
      icon: Share2,
      variant: 'outline',
      color: 'text-purple-400'
    }
  };

  const config = configs[type];
  if (!config) return null;

  const Icon = config.icon;

  return (
    <Badge variant={config.variant} className={`flex items-center space-x-1 ${className}`}>
      <Icon className={`h-3 w-3 ${config.color}`} />
      <span>{formatMetrics(value)}</span>
    </Badge>
  );
}