import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY || 'your-openai-api-key',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

export async function generateAdCopy(productDescription, platform, style) {
  try {
    const prompt = `Create an engaging ${platform} ad for: ${productDescription}. 
    Style: ${style}. 
    ${platform === 'tiktok' ? 'Use viral hooks and Gen-Z language.' : 'Use Instagram-friendly hashtags and visual appeal.'}
    
    Return JSON with: {"hook": "...", "description": "...", "cta": "...", "hashtags": ["..."]}.`;

    const completion = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [
        {
          role: "system", 
          content: "You are an expert social media ad copywriter. Return only valid JSON."
        },
        { role: "user", content: prompt }
      ],
      max_tokens: 500,
      temperature: 0.8,
    });

    const content = completion.choices[0].message.content;
    return JSON.parse(content);
  } catch (error) {
    console.error('Error generating ad copy:', error);
    throw error;
  }
}

export async function generateAdVisual(prompt, style) {
  try {
    const enhancedPrompt = `${prompt}, ${style} style, high quality, professional, social media ready, vibrant colors, modern design`;
    
    const response = await openai.images.generate({
      model: "dall-e-3",
      prompt: enhancedPrompt,
      n: 1,
      size: "1024x1024",
      quality: "standard",
    });

    return response.data[0].url;
  } catch (error) {
    console.error('Error generating ad visual:', error);
    throw error;
  }
}