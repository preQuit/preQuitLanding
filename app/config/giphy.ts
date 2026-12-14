// Same public integration and topic pool as prequitweb/src/data/config/giphyConfig.ts.
export const giphyConfig = {
  apiKey: process.env.NEXT_PUBLIC_GIPHY_API_KEY ?? '',
  rating: 'g',
  weeklyLimit: 10,
  intervalMs: 12_000,
  tags: [
    'video game', 'retro gaming', 'speedrun', 'technology', 'cyberpunk', 'coding',
    'nature', 'ocean', 'forest', 'brainrot', 'meme', 'cartoon', 'adventure time',
    'anime', 'studio ghibli', 'sakura',
  ],
} as const;
