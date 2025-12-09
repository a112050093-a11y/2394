// Unsplash logic - User mentioned they will provide the key later.
// We will setup the variable but assume a fallback for now to ensure the UI looks good immediately.

const UNSPLASH_ACCESS_KEY = process.env.REACT_APP_UNSPLASH_ACCESS_KEY || ''; 

export const fetchCityImage = async (city: string, condition: string): Promise<string> => {
  // Strategy:
  // 1. Try Unsplash API if key exists.
  // 2. Fallback to a generative/placeholder URL that supports keywords.
  
  if (UNSPLASH_ACCESS_KEY) {
    try {
      const response = await fetch(
        `https://api.unsplash.com/photos/random?query=${encodeURIComponent(city + ' ' + condition)}&orientation=landscape&client_id=${UNSPLASH_ACCESS_KEY}`
      );
      if (response.ok) {
        const data = await response.json();
        return data.urls.regular;
      }
    } catch (e) {
      console.warn("Unsplash API failed, using fallback.", e);
    }
  }

  // Fallback: Use pollination.ai for AI generated vibe match or Picsum with seed
  // Pollinations is great for specific keywords.
  // return `https://image.pollinations.ai/prompt/cinematic%20shot%20of%20${encodeURIComponent(city)}%20${encodeURIComponent(condition)}%20weather%20scenery%20hyperrealistic%20wide%20angle?width=1920&height=1080&nologo=true&seed=${Math.floor(Math.random()*1000)}`;
  
  // Alternative: reliable placeholder (Picsum)
  // We use picsum with a seed based on the city to keep it consistent-ish
  // Adding a slight blur to picsum usually looks better for backgrounds
  // But spec says "Immersive", so let's try a keyword-based source if possible.
  // Let's use a specialized image placeholder service that takes keywords.
  
  // Since most free keyword image APIs are flaky, let's stick to a high quality abstraction 
  // or a direct unsplash source URL hack (even though deprecated, sometimes works or redirects)
  // Better safe: Pollinations AI is actually very cool for "Vibe Coding".
  
  const prompt = `landscape of ${city} with ${condition} weather, minimalist, atmospheric, 4k`;
  return `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?width=1600&height=900&nologo=true`;
};
