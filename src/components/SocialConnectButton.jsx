import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Instagram, Music, CheckCircle, AlertCircle } from 'lucide-react';

export function SocialConnectButton({ platform, onConnect, connected = false }) {
  const [isConnecting, setIsConnecting] = useState(false);

  const platformConfig = {
    instagram: {
      name: 'Instagram',
      icon: Instagram,
      color: 'from-purple-500 to-pink-500',
      description: 'Connect your Instagram Business account to post ads'
    },
    tiktok: {
      name: 'TikTok',
      icon: Music,
      color: 'from-black to-pink-500',
      description: 'Connect your TikTok account to post short-form ads'
    }
  };

  const config = platformConfig[platform];
  const Icon = config.icon;

  const handleConnect = async () => {
    setIsConnecting(true);
    try {
      // Simulate connection process
      await new Promise(resolve => setTimeout(resolve, 2000));
      onConnect?.(platform);
    } finally {
      setIsConnecting(false);
    }
  };

  return (
    <Card className="transition-all duration-200 hover:shadow-lg">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className={`p-2 rounded-lg bg-gradient-to-r ${config.color}`}>
              <Icon className="h-5 w-5 text-white" />
            </div>
            <div>
              <CardTitle className="text-lg">{config.name}</CardTitle>
              <CardDescription className="text-sm">
                {config.description}
              </CardDescription>
            </div>
          </div>
          
          {connected ? (
            <Badge variant="accent" className="flex items-center space-x-1">
              <CheckCircle className="h-3 w-3" />
              <span>Connected</span>
            </Badge>
          ) : (
            <Badge variant="outline" className="flex items-center space-x-1">
              <AlertCircle className="h-3 w-3" />
              <span>Not Connected</span>
            </Badge>
          )}
        </div>
      </CardHeader>

      <CardContent>
        {connected ? (
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">
              ✅ Ready to post ads to your {config.name} account
            </p>
            <Button variant="outline" size="sm" className="w-full">
              Manage Connection
            </Button>
          </div>
        ) : (
          <Button
            onClick={handleConnect}
            disabled={isConnecting}
            className="w-full"
            variant="default"
          >
            {isConnecting ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                Connecting...
              </>
            ) : (
              `Connect ${config.name}`
            )}
          </Button>
        )}
      </CardContent>
    </Card>
  );
}