import React, { useState, useEffect } from 'react';
import { AppShell } from './components/AppShell';
import { ImageUploader } from './components/ImageUploader';
import { AdVariantCard } from './components/AdVariantCard';
import { SocialConnectButton } from './components/SocialConnectButton';
import { Button } from './components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './components/ui/select';
import { Badge } from './components/ui/badge';
import { Sparkles, Wand2, Zap, Users, TrendingUp, Loader2 } from 'lucide-react';
import { generateAdCopy, generateAdVisual } from './services/openai';
import { postToInstagram, postToTikTok, getPostMetrics } from './services/socialPlatforms';
import { usePaymentContext } from './hooks/usePaymentContext';

function App() {
  const [uploadedImage, setUploadedImage] = useState(null);
  const [adVariants, setAdVariants] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [connectedPlatforms, setConnectedPlatforms] = useState({
    instagram: false,
    tiktok: false
  });
  const [productDescription, setProductDescription] = useState('');
  const [selectedStyle, setSelectedStyle] = useState('modern');
  const [postedAds, setPostedAds] = useState({});
  const [adMetrics, setAdMetrics] = useState({});
  const [paid, setPaid] = useState(false);
  const [activeTab, setActiveTab] = useState('upload');

  const { createSession } = usePaymentContext();

  const handlePayment = async () => {
    try {
      await createSession();
      setPaid(true);
    } catch (error) {
      console.error('Payment failed:', error);
    }
  };

  const adStyles = [
    { value: 'modern', label: 'Modern & Clean' },
    { value: 'vibrant', label: 'Vibrant & Bold' },
    { value: 'minimal', label: 'Minimal & Elegant' },
    { value: 'playful', label: 'Playful & Fun' },
    { value: 'luxury', label: 'Luxury & Premium' }
  ];

  const handleImageUpload = (image) => {
    setUploadedImage(image);
    setActiveTab('generate');
  };

  const generateVariants = async () => {
    if (!uploadedImage || !productDescription) return;

    if (!paid) {
      alert('Please complete payment to generate ad variations');
      return;
    }

    setIsGenerating(true);
    try {
      const platforms = ['instagram', 'tiktok'];
      const variants = [];

      for (const platform of platforms) {
        // Generate 2-3 variants per platform
        for (let i = 0; i < 2; i++) {
          try {
            // Generate copy
            const copyData = await generateAdCopy(productDescription, platform, selectedStyle);
            
            // Generate visual (using mock for now)
            const visualPrompt = `${productDescription}, ${selectedStyle} style, ${platform} ad format`;
            const visualUrl = uploadedImage.url; // Use uploaded image as base
            
            const variant = {
              id: `${platform}_${Date.now()}_${i}`,
              platform,
              style: selectedStyle,
              hook: copyData.hook,
              description: copyData.description,
              cta: copyData.cta,
              hashtags: copyData.hashtags,
              visualUrl,
              variantType: `${selectedStyle}_${i + 1}`,
              createdAt: new Date().toISOString()
            };

            variants.push(variant);
          } catch (error) {
            console.error(`Error generating variant for ${platform}:`, error);
          }
        }
      }

      setAdVariants(variants);
      setActiveTab('review');
    } catch (error) {
      console.error('Error generating variants:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSocialConnect = (platform) => {
    setConnectedPlatforms(prev => ({
      ...prev,
      [platform]: true
    }));
  };

  const handlePostAd = async (variant, platform) => {
    if (!connectedPlatforms[platform]) {
      alert(`Please connect your ${platform} account first`);
      return;
    }

    try {
      let result;
      if (platform === 'instagram') {
        result = await postToInstagram(variant, 'mock-token');
      } else if (platform === 'tiktok') {
        result = await postToTikTok(variant, 'mock-token');
      }

      if (result.success) {
        setPostedAds(prev => ({
          ...prev,
          [variant.id]: {
            ...result,
            platform,
            postedAt: new Date().toISOString()
          }
        }));

        // Fetch initial metrics after posting
        setTimeout(async () => {
          try {
            const metrics = await getPostMetrics(result.postId, platform);
            setAdMetrics(prev => ({
              ...prev,
              [variant.id]: metrics
            }));
          } catch (error) {
            console.error('Error fetching metrics:', error);
          }
        }, 3000);
      }
    } catch (error) {
      console.error('Error posting ad:', error);
    }
  };

  // Simulate metrics updates
  useEffect(() => {
    if (Object.keys(postedAds).length === 0) return;

    const interval = setInterval(async () => {
      for (const variantId of Object.keys(postedAds)) {
        try {
          const post = postedAds[variantId];
          const metrics = await getPostMetrics(post.postId, post.platform);
          setAdMetrics(prev => ({
            ...prev,
            [variantId]: metrics
          }));
        } catch (error) {
          console.error('Error updating metrics:', error);
        }
      }
    }, 30000); // Update every 30 seconds

    return () => clearInterval(interval);
  }, [postedAds]);

  return (
    <AppShell>
      <div className="space-y-8">
        {/* Hero Section */}
        <div className="text-center space-y-4 py-8">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
            AI-Powered Social Ad Generation
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Upload a product image and let AI create multiple ad variations optimized for Instagram and TikTok. 
            Test different creatives and track performance in real-time.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <Badge variant="accent" className="flex items-center space-x-1">
              <Sparkles className="h-3 w-3" />
              <span>AI-Generated</span>
            </Badge>
            <Badge variant="secondary" className="flex items-center space-x-1">
              <Zap className="h-3 w-3" />
              <span>Auto-Post</span>
            </Badge>
            <Badge variant="outline" className="flex items-center space-x-1">
              <TrendingUp className="h-3 w-3" />
              <span>Performance Tracking</span>
            </Badge>
          </div>
        </div>

        {/* Main Workflow */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="upload">Upload</TabsTrigger>
            <TabsTrigger value="generate" disabled={!uploadedImage}>Generate</TabsTrigger>
            <TabsTrigger value="review" disabled={adVariants.length === 0}>Review</TabsTrigger>
            <TabsTrigger value="connect">Connect</TabsTrigger>
          </TabsList>

          {/* Upload Tab */}
          <TabsContent value="upload" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Wand2 className="h-5 w-5" />
                  <span>Upload Product Image</span>
                </CardTitle>
                <CardDescription>
                  Start by uploading a high-quality product image. This will be the foundation for your AI-generated ad variations.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ImageUploader onImageUpload={handleImageUpload} />
              </CardContent>
            </Card>
          </TabsContent>

          {/* Generate Tab */}
          <TabsContent value="generate" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Generate Ad Variations</CardTitle>
                <CardDescription>
                  Describe your product and choose a style to generate AI-powered ad variations.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Product Description</label>
                  <textarea
                    value={productDescription}
                    onChange={(e) => setProductDescription(e.target.value)}
                    placeholder="Describe your product, its benefits, and target audience..."
                    className="w-full h-24 px-3 py-2 border rounded-md bg-background resize-none focus-ring"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Ad Style</label>
                  <Select value={selectedStyle} onValueChange={setSelectedStyle}>
                    <SelectTrigger>
                      <SelectValue placeholder="Choose an ad style" />
                    </SelectTrigger>
                    <SelectContent>
                      {adStyles.map((style) => (
                        <SelectItem key={style.value} value={style.value}>
                          {style.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {!paid && (
                  <Card className="border-accent/20 bg-accent/5">
                    <CardContent className="pt-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">Unlock AI Ad Generation</p>
                          <p className="text-sm text-muted-foreground">
                            Pay $0.001 to generate unlimited ad variations
                          </p>
                        </div>
                        <Button onClick={handlePayment} variant="accent">
                          Pay & Generate
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )}

                <Button
                  onClick={generateVariants}
                  disabled={!productDescription || isGenerating || !paid}
                  className="w-full"
                  size="lg"
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Generating Ad Variations...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4 mr-2" />
                      Generate Ad Variations
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Review Tab */}
          <TabsContent value="review" className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-semibold">Generated Ad Variations</h2>
                <p className="text-muted-foreground">
                  Review and post your AI-generated ads to social platforms
                </p>
              </div>
              <Badge variant="secondary">
                {adVariants.length} variants generated
              </Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {adVariants.map((variant) => (
                <AdVariantCard
                  key={variant.id}
                  variant={variant}
                  onPost={handlePostAd}
                  posted={!!postedAds[variant.id]}
                  metrics={adMetrics[variant.id]}
                />
              ))}
            </div>
          </TabsContent>

          {/* Connect Tab */}
          <TabsContent value="connect" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Users className="h-5 w-5" />
                  <span>Connect Social Accounts</span>
                </CardTitle>
                <CardDescription>
                  Connect your social media accounts to automatically post generated ad variations.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <SocialConnectButton
                  platform="instagram"
                  onConnect={handleSocialConnect}
                  connected={connectedPlatforms.instagram}
                />
                <SocialConnectButton
                  platform="tiktok"
                  onConnect={handleSocialConnect}
                  connected={connectedPlatforms.tiktok}
                />
              </CardContent>
            </Card>

            {/* Performance Overview */}
            {Object.keys(postedAds).length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <TrendingUp className="h-5 w-5" />
                    <span>Performance Overview</span>
                  </CardTitle>
                  <CardDescription>
                    Track the performance of your posted ads across platforms.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="text-center">
                      <p className="text-2xl font-bold text-blue-400">
                        {Object.values(adMetrics).reduce((sum, metrics) => sum + (metrics?.views || 0), 0).toLocaleString()}
                      </p>
                      <p className="text-sm text-muted-foreground">Total Views</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-red-400">
                        {Object.values(adMetrics).reduce((sum, metrics) => sum + (metrics?.likes || 0), 0).toLocaleString()}
                      </p>
                      <p className="text-sm text-muted-foreground">Total Likes</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-green-400">
                        {Object.values(adMetrics).reduce((sum, metrics) => sum + (metrics?.comments || 0), 0).toLocaleString()}
                      </p>
                      <p className="text-sm text-muted-foreground">Total Comments</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-accent">
                        {Object.keys(postedAds).length}
                      </p>
                      <p className="text-sm text-muted-foreground">Ads Posted</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </AppShell>
  );
}

export default App;