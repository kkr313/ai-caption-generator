// Media service without Firebase dependencies

/**
 * Creates a local URL for a media file (image or video)
 * @param {File} file - The file to process
 * @returns {Promise<string>} - The local URL of the file
 */
export const processMedia = async (file) => {
  try {
    // Create a local URL for the file
    const fileURL = URL.createObjectURL(file);
    return fileURL;
  } catch (error) {
    console.error('Error processing media:', error);
    throw error;
  }
};

/**
 * Mock function to save caption data locally
 * @param {Object} captionData - The caption data to save
 * @returns {Promise<string>} - A mock ID for the saved caption
 */
export const saveCaptionData = async (captionData) => {
  try {
    // Generate a random ID for the caption
    const mockId = 'caption_' + Math.random().toString(36).substr(2, 9);
    
    // Log the caption data to console (for demo purposes)
    console.log('Caption saved (mock):', {
      id: mockId,
      ...captionData,
      createdAt: new Date()
    });
    
    return mockId;
  } catch (error) {
    console.error('Error saving caption data:', error);
    throw error;
  }
};

/**
 * Mock function to get user's recent captions
 * @param {string} userId - The ID of the current user
 * @param {number} limitCount - The maximum number of captions to retrieve
 * @returns {Promise<Array>} - Array of mock caption documents
 */
export const getUserCaptions = async (userId, limitCount = 10) => {
  try {
    // Return empty array for demo purposes
    return [];
    // eslint-disable-next-line no-unreachable
  } catch (error) {
    console.error('Error getting user captions:', error);
    throw error;
  }
};