import React, { useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { storage, db } from '../firebase';
import { useAuth } from '../context/AuthContext';

const CaptionGenerator = () => {
  const { currentUser } = useAuth();
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [captions, setCaptions] = useState([]);
  const [platform, setPlatform] = useState('instagram');
  const [language, setLanguage] = useState('english');
  const [tone, setTone] = useState('casual');
  const [error, setError] = useState('');

  const onDrop = (acceptedFiles) => {
    const selectedFile = acceptedFiles[0];
    setFile(selectedFile);
    
    // Create preview URL
    const previewUrl = URL.createObjectURL(selectedFile);
    setPreview(previewUrl);
    
    // Reset captions when new file is uploaded
    setCaptions([]);
    setError('');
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

  const generateCaptions = async () => {
    if (!file) {
      setError('Please upload an image or video first.');
      return;
    }

    try {
      setLoading(true);
      setError('');

      // Upload file to Firebase Storage
      const fileRef = ref(storage, `uploads/${currentUser.uid}/${Date.now()}-${file.name}`);
      await uploadBytes(fileRef, file);
      const fileUrl = await getDownloadURL(fileRef);

      // In a real application, you would call an AI service here
      // For demo purposes, we'll simulate AI-generated captions
      setTimeout(() => {
        const mockCaptions = generateMockCaptions(platform, language, tone);
        setCaptions(mockCaptions);
        
        // Save to Firestore
        saveToFirestore(fileUrl, mockCaptions);
        
        setLoading(false);
      }, 2000);

    } catch (error) {
      console.error('Error generating captions:', error);
      setError('Failed to generate captions. Please try again.');
      setLoading(false);
    }
  };

  const saveToFirestore = async (fileUrl, generatedCaptions) => {
    try {
      await addDoc(collection(db, 'captions'), {
        userId: currentUser.uid,
        fileUrl,
        platform,
        language,
        tone,
        captions: generatedCaptions,
        createdAt: serverTimestamp(),
      });
    } catch (error) {
      console.error('Error saving to Firestore:', error);
    }
  };

  const generateMockCaptions = (platform, language, tone) => {
    // This would be replaced with actual AI-generated captions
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
      <h1 className="text-3xl font-bold mb-6 text-dark">Caption Generator</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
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
          
          <div className="mt-6 grid grid-cols-1 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Platform</label>
              <select 
                value={platform} 
                onChange={(e) => setPlatform(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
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
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
              >
                <option value="english">English</option>
                <option value="hindi">Hindi</option>
                <option value="hinglish">Hinglish</option>
                <option value="spanish">Spanish</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Tone</label>
              <select 
                value={tone} 
                onChange={(e) => setTone(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
              >
                <option value="casual">Casual</option>
                <option value="professional">Professional</option>
                <option value="funny">Funny</option>
                <option value="motivational">Motivational</option>
                <option value="romantic">Romantic</option>
              </select>
            </div>
          </div>
          
          <button
            onClick={generateCaptions}
            disabled={!file || loading}
            className={`w-full mt-6 py-3 px-4 rounded-md text-white font-medium ${!file || loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-primary hover:bg-opacity-90'}`}
          >
            {loading ? 'Generating...' : 'Generate Captions'}
          </button>
          
          {error && (
            <div className="mt-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
              {error}
            </div>
          )}
        </div>
        
        <div>
          <h2 className="text-xl font-semibold mb-4 text-dark">Generated Captions</h2>
          
          {captions.length > 0 ? (
            <div className="space-y-4">
              {captions.map((caption, index) => (
                <div key={index} className="bg-white p-4 rounded-lg shadow-md">
                  <p className="text-gray-800 mb-2">{caption}</p>
                  <div className="flex justify-end">
                    <button
                      onClick={() => copyToClipboard(caption)}
                      className="text-primary hover:text-opacity-80 text-sm font-medium"
                    >
                      Copy
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-light p-8 rounded-lg text-center">
              <p className="text-gray-500">
                {file ? 'Click "Generate Captions" to get started' : 'Upload an image or video to generate captions'}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CaptionGenerator;