import React, { useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { generateCaptions, suggestSongs } from '../services/groqService';
import { processMedia } from '../services/mediaService';
import { Tab } from '@headlessui/react';

const CaptionGenerator = () => {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [captions, setCaptions] = useState([]);
  const [songSuggestions, setSongSuggestions] = useState([]);
  const [platform, setPlatform] = useState('instagram');
  const [language, setLanguage] = useState('english');
  const [tone, setTone] = useState('casual');
  const [mood, setMood] = useState('upbeat');
  const [error, setError] = useState('');

  const onDrop = async (acceptedFiles) => {
    const selectedFile = acceptedFiles[0];
    setFile(selectedFile);
    
    // Create preview URL using processMedia
    try {
      const previewUrl = await processMedia(selectedFile);
      setPreview(previewUrl);
      
      // Reset captions and song suggestions when new file is uploaded
      setCaptions([]);
      setSongSuggestions([]);
      setError('');
    } catch (error) {
      setError('Error processing media: ' + error.message);
    }
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.gif'],
      'video/*': ['.mp4', '.mov', '.avi']
    },
    maxFiles: 1,
    maxSize: 10485760, // 10MB
  });

  const generateAICaptions = async () => {
    if (!file) {
      setError('Please upload an image or video first.');
      return;
    }

    try {
      setLoading(true);
      setError('');
      setCaptions([]);
      
      // Determine media type
      const mediaType = file.type.startsWith('image/') ? 'image' : 'video';
      
      // Generate captions using Groq API
      const generatedCaptions = await generateCaptions(preview, mediaType, platform, language, tone);
      
      if (generatedCaptions && Array.isArray(generatedCaptions) && generatedCaptions.length > 0) {
        setCaptions(generatedCaptions);
      } else {
        setError('No captions were generated. Please try again with a different image or video.');
      }
      
      setLoading(false);
    } catch (error) {
      console.error('Error generating captions:', error);
      setError('Failed to generate captions. Using mock data instead.');
      // Use mock captions as fallback when API fails
      const mockCaptions = generateMockCaptions(platform, language, tone);
      setCaptions(mockCaptions);
      setLoading(false);
    }
  };

  // Generate song suggestions using Groq API
  const generateSongSuggestions = async () => {
    if (!file) {
      setError('Please upload an image or video first.');
      return;
    }

    try {
      setLoading(true);
      setError('');
      setSongSuggestions([]);
      
      // Determine media type
      const mediaType = file.type.startsWith('image/') ? 'image' : 'video';
      
      // Generate song suggestions using Groq API
      const songs = await suggestSongs(preview, mediaType, mood, language);
      
      if (songs && Array.isArray(songs) && songs.length > 0) {
        setSongSuggestions(songs);
      } else {
        setError('No song suggestions were generated. Please try again with a different image or video.');
      }
      
      setLoading(false);
    } catch (error) {
      console.error('Error generating song suggestions:', error);
      setError('Failed to generate song suggestions. Please try again.');
      setLoading(false);
    }
  };

  // Fallback to mock captions if the API fails
  // This is used as a fallback when the API call fails
  const generateMockCaptions = (platform, language, tone) => {
    // This is a fallback in case the API is not configured
    const mockCaptionSets = {
      instagram: {
        casual: [
          "Living my best life ✨",
          "Weekend vibes only 🙌",
          "This moment is everything 💫",
          "Collecting moments, not things 📸",
          "Life is better when you're laughing 😊"
        ],
        professional: [
          "Excited to share this new project with you all! #innovation",
          "Growth happens outside your comfort zone. #professionaldevelopment",
          "Building connections and expanding horizons. #networking",
          "Investing in knowledge always pays the best interest. #learning",
          "Success is a journey, not a destination. #goals"
        ],
        funny: [
          "When life gives you lemons, take a selfie 🤳🍋",
          "My bed is calling and I must go 😴",
          "Diet plan: 1. Eat pizza 2. Feel guilty 3. Repeat 🍕",
          "I followed my heart and it led me to the fridge 🍔",
          "Friday mood: Still need coffee despite sleeping for 10 hours ☕"
        ]
      },
      tiktok: {
        casual: [
          "POV: When you finally get it right ✅",
          "This trend is everything 🔥",
          "Reply to @user yes, I did that 💁‍♀️",
          "The way this turned out though 😍",
          "Day in my life 🌟 #fyp"
        ],
        professional: [
          "3 tips to boost your productivity #learnontiktok",
          "How I grew my business in 30 days #smallbusiness",
          "The strategy that changed everything #careertips",
          "Behind the scenes of my creative process #create",
          "This is how professionals do it #tutorial"
        ],
        funny: [
          "Tell me you're [x] without telling me you're [x] 😂",
          "My toxic trait is... #relatable",
          "When you try to... but then... 🤦‍♀️",
          "POV: Everyone when I... 🤣",
          "The way I ran to make this video 🏃‍♀️"
        ]
      }
    };

    // Default to Instagram casual if platform/tone not found
    return mockCaptionSets[platform]?.[tone] || mockCaptionSets.instagram.casual;
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    // You could add a toast notification here
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6 text-dark">Media Content Generator</h1>
      
      {/* Media Upload Section */}
      <div className="mb-8 bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold mb-4 text-dark">Upload Media</h2>
        <div 
          {...getRootProps()} 
          className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${isDragActive ? 'border-primary bg-primary bg-opacity-10' : 'border-gray-300 hover:border-primary'}`}
        >
          <input {...getInputProps()} />
          {preview ? (
            <div className="flex flex-col items-center">
              {file.type.startsWith('image/') ? (
                <img src={preview} alt="Preview" className="max-h-64 mb-4 rounded" />
              ) : (
                <video src={preview} controls className="max-h-64 mb-4 rounded" />
              )}
              <p className="text-sm text-gray-500">{file.name}</p>
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  setFile(null);
                  setPreview(null);
                  setCaptions([]);
                  setSongSuggestions([]);
                }}
                className="mt-2 text-red-500 hover:text-red-700"
              >
                Remove
              </button>
            </div>
          ) : (
            <div>
              <p className="text-lg mb-2">Drag & drop your image or video here</p>
              <p className="text-sm text-gray-500 mb-4">or click to select a file</p>
              <p className="text-xs text-gray-400">Supported formats: JPEG, PNG, GIF, MP4, MOV (Max: 10MB)</p>
            </div>
          )}
        </div>
        
        {error && (
          <div className="mt-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded shadow-sm">
            <p className="font-medium">{error}</p>
          </div>
        )}
      </div>
      
      {/* Tabs for Caption and Song Generation */}
      <Tab.Group>
        <Tab.List className="flex space-x-1 rounded-xl bg-primary/20 p-1 mb-6">
          <Tab
            className={({ selected }) =>
              `w-full rounded-lg py-2.5 text-sm font-medium leading-5 text-primary ring-white ring-opacity-60 ring-offset-2 ring-offset-primary focus:outline-none focus:ring-2 ${
                selected
                  ? 'bg-white shadow'
                  : 'text-white hover:bg-white/[0.12] hover:text-primary'
              }`
            }
          >
            Image Captions
          </Tab>
          <Tab
            className={({ selected }) =>
              `w-full rounded-lg py-2.5 text-sm font-medium leading-5 text-primary ring-white ring-opacity-60 ring-offset-2 ring-offset-primary focus:outline-none focus:ring-2 ${
                selected
                  ? 'bg-white shadow'
                  : 'text-white hover:bg-white/[0.12] hover:text-primary'
              }`
            }
          >
            Song Suggestions
          </Tab>
        </Tab.List>
        
        <Tab.Panels className="mt-2">
          {/* Image Caption Panel */}
          <Tab.Panel className="rounded-xl bg-white p-6 shadow-md">
            <h2 className="text-xl font-semibold mb-4 text-dark">Image Caption Generator</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Caption Settings */}
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Platform</label>
                  <select 
                    value={platform} 
                    onChange={(e) => setPlatform(e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary bg-white text-gray-800"
                  >
                    <option value="instagram">Instagram</option>
                    <option value="tiktok">TikTok</option>
                    <option value="youtube">YouTube Shorts</option>
                    <option value="facebook">Facebook</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Language</label>
                  <select 
                    value={language} 
                    onChange={(e) => setLanguage(e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary bg-white text-gray-800"
                  >
                    <option value="english">English</option>
                    <option value="hindi">Hindi</option>
                    <option value="hinglish">Hinglish</option>
                    <option value="spanish">Spanish</option>
                    <option value="french">French</option>
                    <option value="german">German</option>
                    <option value="japanese">Japanese</option>
                    <option value="korean">Korean</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Tone</label>
                  <select 
                    value={tone} 
                    onChange={(e) => setTone(e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary bg-white text-gray-800"
                  >
                    <option value="casual">Casual</option>
                    <option value="professional">Professional</option>
                    <option value="funny">Funny</option>
                    <option value="motivational">Motivational</option>
                    <option value="romantic">Romantic</option>
                    <option value="sarcastic">Sarcastic</option>
                    <option value="inspirational">Inspirational</option>
                  </select>
                </div>
                
                <button
                  onClick={generateAICaptions}
                  disabled={!file || loading}
                  className={`w-full mt-4 py-3 px-4 rounded-md text-white font-medium ${!file || loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-primary hover:bg-opacity-90'}`}
                >
                  {loading ? 'Analyzing Image & Generating...' : 'Generate Captions'}
                </button>
              </div>
              
              {/* Generated Captions */}
              <div>
                <h3 className="text-lg font-medium mb-3 text-dark">Generated Captions</h3>
                
                {captions.length > 0 ? (
                   <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
                     {captions.map((caption, index) => (
                       <div key={index} className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                         <p className="text-gray-800 mb-2 whitespace-pre-wrap">{caption}</p>
                         <div className="flex justify-end">
                           <button
                             onClick={() => copyToClipboard(caption)}
                             className="text-primary hover:text-opacity-80 text-sm font-medium flex items-center bg-primary/10 px-3 py-1 rounded-full hover:bg-primary/20 transition-colors"
                           >
                             <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                             </svg>
                             Copy
                           </button>
                         </div>
                       </div>
                     ))}
                   </div>
                 ) : (
                   <div className="bg-white p-8 rounded-lg text-center h-64 flex items-center justify-center border border-gray-200 shadow-sm">
                     <p className="text-gray-500">
                       {file ? 'Click "Generate Captions" to analyze your image and create captions' : 'Upload an image or video first'}
                     </p>
                   </div>
                 )}
              </div>
            </div>
          </Tab.Panel>
          
          {/* Song Suggestions Panel */}
          <Tab.Panel className="rounded-xl bg-white p-6 shadow-md">
            <h2 className="text-xl font-semibold mb-4 text-dark">Song Suggestion Generator</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Song Settings */}
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Mood</label>
                  <select 
                    value={mood} 
                    onChange={(e) => setMood(e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary bg-white text-gray-800"
                  >
                    <option value="upbeat">Upbeat</option>
                    <option value="chill">Chill</option>
                    <option value="energetic">Energetic</option>
                    <option value="romantic">Romantic</option>
                    <option value="melancholic">Melancholic</option>
                    <option value="inspirational">Inspirational</option>
                    <option value="party">Party</option>
                    <option value="focus">Focus</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Language</label>
                  <select 
                    value={language} 
                    onChange={(e) => setLanguage(e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary bg-white text-gray-800"
                  >
                    <option value="english">English</option>
                    <option value="hindi">Hindi</option>
                    <option value="spanish">Spanish</option>
                    <option value="korean">Korean</option>
                    <option value="japanese">Japanese</option>
                    <option value="french">French</option>
                    <option value="any">Any Language</option>
                  </select>
                </div>
                
                <button
                  onClick={generateSongSuggestions}
                  disabled={!file || loading}
                  className={`w-full mt-4 py-3 px-4 rounded-md text-white font-medium ${!file || loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-primary hover:bg-opacity-90'}`}
                >
                  {loading ? 'Analyzing & Finding Songs...' : 'Suggest Songs'}
                </button>
              </div>
              
              {/* Generated Song Suggestions */}
              <div>
                <h3 className="text-lg font-medium mb-3 text-dark">Song Recommendations</h3>
                
                {songSuggestions.length > 0 ? (
                  <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
                    {songSuggestions.map((song, index) => (
                      <div key={index} className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                        <p className="text-gray-800 mb-2 whitespace-pre-wrap">{song}</p>
                        <div className="flex justify-end">
                          <button
                            onClick={() => copyToClipboard(song)}
                            className="text-primary hover:text-opacity-80 text-sm font-medium flex items-center bg-primary/10 px-3 py-1 rounded-full hover:bg-primary/20 transition-colors"
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                            </svg>
                            Copy
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="bg-white p-8 rounded-lg text-center h-64 flex items-center justify-center border border-gray-200 shadow-sm">
                    <p className="text-gray-500">
                      {file ? 'Click "Suggest Songs" to analyze your image and find matching songs' : 'Upload an image or video first'}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </Tab.Panel>
        </Tab.Panels>
      </Tab.Group>
    </div>
  );
};

export default CaptionGenerator;