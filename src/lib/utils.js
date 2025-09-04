import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function formatMetrics(value) {
  if (value >= 1000000) {
    return `${(value / 1000000).toFixed(1)}M`;
  }
  if (value >= 1000) {
    return `${(value / 1000).toFixed(1)}K`;
  }
  return value.toString();
}

export function generateAdPrompt(productDescription, platform, style) {
  const platformSpecs = {
    instagram: "Instagram-friendly with trendy hashtags and visual appeal",
    tiktok: "TikTok-style with viral hooks and Gen-Z language"
  };

  return `Create an engaging ${platform} ad for: ${productDescription}. 
  Style: ${style}. 
  Platform requirements: ${platformSpecs[platform]}. 
  Include compelling hook, benefit-focused copy, and call-to-action.`;
}