// Mock service for social media posting
// In production, integrate with actual APIs

export async function postToInstagram(adData, accessToken) {
  try {
    // Mock implementation
    console.log('Posting to Instagram:', adData);
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Mock successful response
    return {
      success: true,
      postId: `ig_${Date.now()}`,
      url: `https://instagram.com/p/${Math.random().toString(36).substr(2, 9)}`,
      platform: 'instagram'
    };
  } catch (error) {
    console.error('Instagram posting error:', error);
    throw error;
  }
}

export async function postToTikTok(adData, accessToken) {
  try {
    // Mock implementation
    console.log('Posting to TikTok:', adData);
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Mock successful response
    return {
      success: true,
      postId: `tt_${Date.now()}`,
      url: `https://tiktok.com/@user/video/${Math.random().toString(36).substr(2, 9)}`,
      platform: 'tiktok'
    };
  } catch (error) {
    console.error('TikTok posting error:', error);
    throw error;
  }
}

export async function getPostMetrics(postId, platform) {
  try {
    // Mock implementation
    console.log('Fetching metrics for:', postId, platform);
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Mock metrics data
    return {
      views: Math.floor(Math.random() * 10000) + 100,
      likes: Math.floor(Math.random() * 500) + 10,
      comments: Math.floor(Math.random() * 50) + 1,
      shares: Math.floor(Math.random() * 25) + 1,
    };
  } catch (error) {
    console.error('Error fetching metrics:', error);
    throw error;
  }
}