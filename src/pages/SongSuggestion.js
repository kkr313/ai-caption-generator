import React, { useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { storage, db } from '../firebase';
import { useAuth } from '../context/AuthContext';

const SongSuggestion = () => {
  const { currentUser } = useAuth();
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [songs, setSongs] = useState([]);
  const [platform, setPlatform] = useState('instagram');
  const [genre, setGenre] = useState('pop');
  const [mood, setMood] = useState('happy');
  const [error, setError] = useState('');

  const onDrop = (acceptedFiles) => {
    const selectedFile = acceptedFiles[0];
    setFile(selectedFile);
    
    // Create preview URL
    const previewUrl = URL.createObjectURL(selectedFile);
    setPreview(previewUrl);
    
    // Reset songs when new file is uploaded
    setSongs([]);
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

  const generateSongSuggestions = async () => {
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
      // For demo purposes, we'll simulate AI-generated song suggestions
      setTimeout(() => {
        const mockSongs = generateMockSongs(platform, genre, mood);
        setSongs(mockSongs);
        
        // Save to Firestore
        saveToFirestore(fileUrl, mockSongs);
        
        setLoading(false);
      }, 2000);

    } catch (error) {
      console.error('Error generating song suggestions:', error);
      setError('Failed to generate song suggestions. Please try again.');
      setLoading(false);
    }
  };

  const saveToFirestore = async (fileUrl, generatedSongs) => {
    try {
      await addDoc(collection(db, 'songs'), {
        userId: currentUser.uid,
        fileUrl,
        platform,
        genre,
        mood,
        songs: generatedSongs,
        createdAt: serverTimestamp(),
      });
    } catch (error) {
      console.error('Error saving to Firestore:', error);
    }
  };

  const generateMockSongs = (platform, genre, mood) => {
    // This would be replaced with actual AI-generated song suggestions
    const mockSongSets = {
      pop: {
        happy: [
          { title: "Good as Hell", artist: "Lizzo", duration: "3:22", link: "#" },
          { title: "Uptown Funk", artist: "Mark Ronson ft. Bruno Mars", duration: "4:30", link: "#" },
          { title: "Can't Stop the Feeling", artist: "Justin Timberlake", duration: "3:56", link: "#" },
          { title: "Happy", artist: "Pharrell Williams", duration: "3:53", link: "#" },
          { title: "Levitating", artist: "Dua Lipa", duration: "3:23", link: "#" }
        ],
        sad: [
          { title: "Someone Like You", artist: "Adele", duration: "4:45", link: "#" },
          { title: "All Too Well", artist: "Taylor Swift", duration: "5:29", link: "#" },
          { title: "When the Party's Over", artist: "Billie Eilish", duration: "3:16", link: "#" },
          { title: "Glimpse of Us", artist: "Joji", duration: "3:53", link: "#" },
          { title: "Drivers License", artist: "Olivia Rodrigo", duration: "4:02", link: "#" }
        ],
        romantic: [
          { title: "Perfect", artist: "Ed Sheeran", duration: "4:23", link: "#" },
          { title: "All of Me", artist: "John Legend", duration: "4:29", link: "#" },
          { title: "Love On Top", artist: "Beyoncé", duration: "4:27", link: "#" },
          { title: "Lover", artist: "Taylor Swift", duration: "3:41", link: "#" },
          { title: "At Last", artist: "Etta James", duration: "2:59", link: "#" }
        ]
      },
      hiphop: {
        happy: [
          { title: "Good Day", artist: "Ice Cube", duration: "3:35", link: "#" },
          { title: "Juicy", artist: "The Notorious B.I.G.", duration: "5:02", link: "#" },
          { title: "Hey Ya!", artist: "OutKast", duration: "3:55", link: "#" },
          { title: "Sunflower", artist: "Post Malone, Swae Lee", duration: "2:38", link: "#" },
          { title: "HUMBLE.", artist: "Kendrick Lamar", duration: "2:57", link: "#" }
        ],
        sad: [
          { title: "Changes", artist: "2Pac", duration: "4:29", link: "#" },
          { title: "Stan", artist: "Eminem ft. Dido", duration: "6:44", link: "#" },
          { title: "Hotline Bling", artist: "Drake", duration: "4:27", link: "#" },
          { title: "Lucid Dreams", artist: "Juice WRLD", duration: "3:59", link: "#" },
          { title: "XO Tour Llif3", artist: "Lil Uzi Vert", duration: "3:00", link: "#" }
        ],
        romantic: [
          { title: "All I Need", artist: "Method Man ft. Mary J. Blige", duration: "3:48", link: "#" },
          { title: "Love", artist: "Kendrick Lamar ft. Zacari", duration: "3:33", link: "#" },
          { title: "Redbone", artist: "Childish Gambino", duration: "5:26", link: "#" },
          { title: "Earned It", artist: "The Weeknd", duration: "4:37", link: "#" },
          { title: "Best Part", artist: "Daniel Caesar ft. H.E.R.", duration: "3:30", link: "#" }
        ]
      }
    };

    // Default to pop happy if genre/mood not found
    return mockSongSets[genre]?.[mood] || mockSongSets.pop.happy;
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6 text-dark">Song Suggestions</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <div 
            {...getRootProps()} 
            className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${isDragActive ? 'border-secondary bg-secondary bg-opacity-10' : 'border-gray-300 hover:border-secondary'}`}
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
                    setSongs([]);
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
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-secondary focus:border-secondary"
              >
                <option value="instagram">Instagram</option>
                <option value="tiktok">TikTok</option>
                <option value="youtube">YouTube Shorts</option>
                <option value="facebook">Facebook</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Genre</label>
              <select 
                value={genre} 
                onChange={(e) => setGenre(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-secondary focus:border-secondary"
              >
                <option value="pop">Pop</option>
                <option value="hiphop">Hip Hop</option>
                <option value="rock">Rock</option>
                <option value="electronic">Electronic</option>
                <option value="indie">Indie</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Mood</label>
              <select 
                value={mood} 
                onChange={(e) => setMood(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-secondary focus:border-secondary"
              >
                <option value="happy">Happy</option>
                <option value="sad">Sad</option>
                <option value="energetic">Energetic</option>
                <option value="romantic">Romantic</option>
                <option value="chill">Chill</option>
              </select>
            </div>
          </div>
          
          <button
            onClick={generateSongSuggestions}
            disabled={!file || loading}
            className={`w-full mt-6 py-3 px-4 rounded-md text-white font-medium ${!file || loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-secondary hover:bg-opacity-90'}`}
          >
            {loading ? 'Generating...' : 'Find Song Suggestions'}
          </button>
          
          {error && (
            <div className="mt-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
              {error}
            </div>
          )}
        </div>
        
        <div>
          <h2 className="text-xl font-semibold mb-4 text-dark">Suggested Songs</h2>
          
          {songs.length > 0 ? (
            <div className="space-y-4">
              {songs.map((song, index) => (
                <div key={index} className="bg-white p-4 rounded-lg shadow-md">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="font-medium text-dark">{song.title}</h3>
                    <span className="text-sm text-gray-500">{song.duration}</span>
                  </div>
                  <p className="text-gray-600 text-sm mb-3">{song.artist}</p>
                  <div className="flex justify-between items-center">
                    <button className="text-secondary hover:text-opacity-80 text-sm font-medium">
                      Preview
                    </button>
                    <button className="text-primary hover:text-opacity-80 text-sm font-medium">
                      Use This Song
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-light p-8 rounded-lg text-center">
              <p className="text-gray-500">
                {file ? 'Click "Find Song Suggestions" to get started' : 'Upload an image or video to get song suggestions'}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SongSuggestion;