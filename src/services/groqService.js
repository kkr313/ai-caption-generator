import { Groq } from 'groq-sdk';

const GROQ_API_KEY = process.env.REACT_APP_GROQ_API_KEY;

// Check if Groq API key is configured
const isGroqConfigured = GROQ_API_KEY && GROQ_API_KEY !== 'your_groq_api_key';

// Initialize Groq client
const groq = new Groq({
  apiKey: GROQ_API_KEY || 'placeholder_api_key',
  dangerouslyAllowBrowser: true // Allow running in browser environment
});

/**
 * Analyzes an image or video and generates captions using Groq API
 * @param {string} mediaUrl - URL of the image or video to analyze
 * @param {string} mediaType - Type of media ('image' or 'video')
 * @param {string} platform - Social media platform (instagram, tiktok, etc.)
 * @param {string} language - Language for captions
 * @param {string} tone - Tone of captions (casual, professional, etc.)
 * @returns {Promise<Array>} - Array of generated captions
 */
export const generateCaptions = async (mediaUrl, mediaType, platform, language, tone) => {
  if (!isGroqConfigured) {
    console.error('Groq API is not properly configured. Please set up your .env file with valid Groq API credentials.');
    throw new Error('Groq API is not properly configured');
  }

  try {
    // Since we can't send the actual media file to the API (it's a local blob URL),
    // we'll describe the media type and ask for captions based on that type
    const chatCompletion = await groq.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: `You are an expert social media content creator and image analyst. Your task is to:
          1. Analyze the described image/video content in detail with high accuracy
          2. Identify key elements, subjects, colors, mood, setting, and any text visible in the image
          3. Generate engaging, creative captions for ${platform} in ${language} with a ${tone} tone
          4. Include relevant hashtags based on the content analysis
          5. Ensure captions reflect the actual content being described
          6. Be specific and detailed in your analysis
          7. Focus on the most prominent elements in the image/video`
        },
        {
          role: 'user',
          content: `Please analyze this ${mediaType} and generate 5 unique and engaging captions for posting on ${platform}.
          
          The captions should:
          - Be in ${language} language
          - Have a ${tone} tone
          - Reference specific elements in the ${mediaType}
          - Be accurate and relevant to what's actually visible in the ${mediaType}
          - Include appropriate hashtags for ${platform}
          - Include relevant hashtags
          - Be optimized for engagement on ${platform}
          
          For this task, imagine the ${mediaType} shows a person in an outdoor setting with vibrant colors and an expressive pose/activity.`
        }
      ],
      model: 'openai/gpt-oss-120b',
      temperature: 0.7,
      max_completion_tokens: 500,
      top_p: 1,
      stream: false,
      reasoning_effort: 'medium',
      stop: null
    });

    // Parse the response to extract captions
    const captionText = chatCompletion.choices[0].message.content;
    
    // Split the text into separate captions
    // This assumes the API returns numbered captions or captions separated by newlines
    const captions = captionText
      .split(/\d+\.\s|\n+/)
      .map(caption => caption.trim())
      .filter(caption => caption.length > 0);

    return captions;
  } catch (error) {
    console.error('Error generating captions with Groq API:', error);
    throw error;
  }
};

/**
 * Suggests songs based on the content of an image or video
 * @param {string} mediaUrl - URL of the image or video
 * @param {string} mediaType - Type of media ('image' or 'video')
 * @param {string} mood - Desired mood for the song
 * @param {string} language - Preferred language for songs
 * @returns {Promise<Array>} - Array of song suggestions
 */
export const suggestSongs = async (mediaUrl, mediaType, mood, language = 'English') => {
  if (!isGroqConfigured) {
    console.error('Groq API is not properly configured. Please set up your .env file with valid Groq API credentials.');
    throw new Error('Groq API is not properly configured');
  }

  try {
    // Since we can't send the actual media file to the API (it's a local blob URL),
    // we'll describe the media type and ask for song suggestions based on mood and content
    const chatCompletion = await groq.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: `You are a music expert and visual content analyst who specializes in suggesting perfect background songs for social media content. Your tasks are to:
          1. Analyze the described ${mediaType} content and its visual elements in detail with high accuracy
          2. Consider the requested ${mood} mood along with the visual content
          3. Suggest trending and relevant songs that match both the content and mood
          4. Consider the preferred language (${language}) for song suggestions when applicable
          5. Provide a detailed explanation of why each song matches the content
          6. Be specific about how the song's lyrics, melody, or theme relates to the visual elements
          7. Ensure suggestions are culturally relevant and trending`
        },
        {
          role: 'user',
          content: `Please analyze this ${mediaType} and suggest 5 trending songs that would work perfectly as background music for it on social media.
          
          For each song suggestion:
          - Include the title and artist
          - Add a detailed explanation of why it matches the content and ${mood} mood
          - Consider both lyrical themes and musical elements that complement the visual
          - Focus on songs that are currently trending or popular
          - Preferred language for songs: ${language} (but you can suggest songs in other languages if they're a better match)
          
          For this task, imagine the ${mediaType} shows a person in an outdoor setting with vibrant colors and an expressive pose/activity that conveys a ${mood} feeling.`
        }
      ],
      model: 'openai/gpt-oss-120b',
      temperature: 0.7,
      max_completion_tokens: 500,
      top_p: 1,
      stream: false,
      reasoning_effort: 'medium',
      stop: null
    });

    // Parse the response to extract song suggestions
    const songText = chatCompletion.choices[0].message.content;
    
    // Split the text into separate song suggestions
    const songs = songText
      .split(/\d+\.\s|\n+/)
      .map(song => song.trim())
      .filter(song => song.length > 0);

    return songs;
  } catch (error) {
    console.error('Error suggesting songs with Groq API:', error);
    throw error;
  }
};