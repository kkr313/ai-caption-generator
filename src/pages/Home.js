import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaInstagram, FaTiktok, FaYoutube, FaWhatsapp, FaTwitter, FaMagic, FaGlobe, FaMusic, FaRegLightbulb, FaRegStar, FaRegClock, FaRocket } from 'react-icons/fa';
import { SiThreads } from 'react-icons/si';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Home = () => {
  // No authentication needed anymore
  
  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: 'ease-in-out',
      once: false,
      mirror: true,
    });
  }, []);

  return (
    <div className="flex flex-col items-center bg-dark text-textLight relative overflow-hidden">
      {/* Animated background elements - Full page */}
      <div className="fixed inset-0 z-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-[40vw] h-[40vw] bg-purple-600/20 rounded-full filter blur-[100px] animate-blob"></div>
        <div className="absolute top-1/3 right-1/4 w-[45vw] h-[45vw] bg-blue-600/20 rounded-full filter blur-[100px] animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-0 right-1/3 w-[50vw] h-[50vw] bg-pink-600/20 rounded-full filter blur-[100px] animate-blob animation-delay-4000"></div>
        <div className="absolute bottom-1/4 left-1/3 w-[35vw] h-[35vw] bg-cyan-600/20 rounded-full filter blur-[100px] animate-blob animation-delay-3000"></div>
        
        {/* Grid lines for cyberpunk effect */}
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        
        {/* Floating particles */}
        <div className="absolute inset-0">
          {Array.from({ length: 20 }).map((_, index) => (
            <div 
              key={index}
              className="absolute w-1 h-1 bg-white rounded-full animate-float"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animationDuration: `${Math.random() * 10 + 10}s`,
                animationDelay: `${Math.random() * 10}s`,
                opacity: Math.random() * 0.5 + 0.3
              }}
            />
          ))}
        </div>
      </div>
      {/* Hero Section */}
      <section className="w-full min-h-screen flex items-center justify-center py-16 md:py-24 lg:py-32 text-textLight text-center relative z-10">
        <div className="container mx-auto px-4 relative">
          <div data-aos="fade-up" className="max-w-5xl mx-auto">
            <div className="mb-8 flex justify-center">
              <div className="w-24 h-24 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(236,72,153,0.7)] animate-pulse-slow">
                <FaRocket className="text-white text-4xl" />
              </div>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-8xl font-bold mb-8 leading-tight">
              Create <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 animate-gradient">Engaging Content</span> with AI
            </h1>
            
            <p className="text-xl md:text-2xl mb-12 max-w-3xl mx-auto text-gray-300 leading-relaxed">
              Upload your <span className="text-pink-400 font-semibold">image</span> or <span className="text-indigo-400 font-semibold">video</span>, and let our AI generate perfect captions and song suggestions for your social media posts.
            </p>
            
            <div className="relative">
              <Link 
                to="/dashboard" 
                className="bg-white text-black font-bold py-5 px-12 rounded-full hover:bg-gray-100 hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:scale-105 transition-all duration-300 text-xl inline-flex items-center border-2 border-white/20 backdrop-blur-sm"
              >
                <FaMagic className="mr-3" /> Start Creating for Free
              </Link>
            </div>
            
            <div className="mt-16 flex flex-wrap justify-center gap-4">
              <div className="bg-black/30 backdrop-blur-lg border border-white/10 rounded-xl p-4 shadow-[0_0_15px_rgba(255,255,255,0.1)] hover:shadow-[0_0_20px_rgba(236,72,153,0.3)] transition-all duration-300">
                <p className="text-sm text-gray-400">Trusted by</p>
                <p className="text-2xl font-bold text-white">10,000+</p>
                <p className="text-sm text-gray-400">Creators</p>
              </div>
              
              <div className="bg-black/30 backdrop-blur-lg border border-white/10 rounded-xl p-4 shadow-[0_0_15px_rgba(255,255,255,0.1)] hover:shadow-[0_0_20px_rgba(236,72,153,0.3)] transition-all duration-300">
                <p className="text-sm text-gray-400">Generated</p>
                <p className="text-2xl font-bold text-white">1M+</p>
                <p className="text-sm text-gray-400">Captions</p>
              </div>
              
              <div className="bg-black/30 backdrop-blur-lg border border-white/10 rounded-xl p-4 shadow-[0_0_15px_rgba(255,255,255,0.1)] hover:shadow-[0_0_20px_rgba(236,72,153,0.3)] transition-all duration-300">
                <p className="text-sm text-gray-400">Supported</p>
                <p className="text-2xl font-bold text-white">6+</p>
                <p className="text-sm text-gray-400">Platforms</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Demo Section */}
      <section className="w-full py-20 relative z-10">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16" data-aos="fade-up">
            <div className="inline-block mb-4">
              <div className="relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-pink-500 to-indigo-500 rounded-lg blur-sm opacity-75"></div>
                <div className="relative bg-black px-6 py-2 rounded-lg border border-white/10">
                  <span className="text-white font-semibold">TRY IT NOW</span>
                </div>
              </div>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-textLight">
              See the <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 animate-gradient">AI Magic</span> in Action
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">Upload your image or video and let our AI generate perfect captions and song suggestions.</p>
          </div>
          
          <div className="max-w-4xl mx-auto bg-black/40 backdrop-blur-xl p-8 md:p-12 rounded-3xl border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.3)] relative overflow-hidden" data-aos="fade-up">
            {/* Glow effects */}
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-pink-500/30 rounded-full filter blur-3xl"></div>
            <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-indigo-500/30 rounded-full filter blur-3xl"></div>
            
            {/* Grid lines */}
            <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
            
            <div className="relative z-10">
              <div className="text-center">
                <h3 className="text-2xl font-bold mb-6 text-textLight">Upload Your Media</h3>
                <p className="text-gray-400 mb-8">Upload an image or video to generate AI-powered captions and song suggestions.</p>
                  <Link 
                    to="/caption-generator" 
                    className="bg-gradient-to-r from-pink-500 to-indigo-500 text-white font-bold py-4 px-10 rounded-full hover:shadow-[0_0_30px_rgba(236,72,153,0.7)] hover:scale-105 transition-all duration-300 inline-flex items-center"
                  >
                    <FaMagic className="mr-2" /> Try Caption Generator
                  </Link>
                </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Features Section */}
      <section className="w-full py-20 relative z-10">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16" data-aos="fade-up">
            <div className="inline-block mb-4">
              <div className="relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-pink-500 to-indigo-500 rounded-lg blur-sm opacity-75"></div>
                <div className="relative bg-black px-6 py-2 rounded-lg border border-white/10">
                  <span className="text-white font-semibold">AI-POWERED</span>
                </div>
              </div>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-textLight">
              Powerful <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 animate-gradient">AI Features</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">Our cutting-edge AI technology helps you create content that stands out and engages your audience.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            <div className="bg-black/30 backdrop-blur-lg p-8 rounded-2xl shadow-[0_0_30px_rgba(0,0,0,0.3)] border border-white/10 hover:border-pink-500/50 hover:shadow-[0_0_30px_rgba(236,72,153,0.3)] transition-all duration-300 group" data-aos="fade-up" data-aos-delay="100">
              <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-indigo-500 text-white rounded-2xl flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform duration-300 shadow-[0_0_20px_rgba(236,72,153,0.5)]">
                <FaRegLightbulb size={28} />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-textLight group-hover:text-pink-400 transition-colors duration-300">AI Content Analysis</h3>
              <p className="text-gray-400 leading-relaxed">Our advanced AI analyzes your images and videos to create relevant, engaging, and personalized content that resonates with your audience.</p>
            </div>
            
            <div className="bg-black/30 backdrop-blur-lg p-8 rounded-2xl shadow-[0_0_30px_rgba(0,0,0,0.3)] border border-white/10 hover:border-pink-500/50 hover:shadow-[0_0_30px_rgba(236,72,153,0.3)] transition-all duration-300 group" data-aos="fade-up" data-aos-delay="200">
              <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-indigo-500 text-white rounded-2xl flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform duration-300 shadow-[0_0_20px_rgba(236,72,153,0.5)]">
                <FaGlobe size={28} />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-textLight group-hover:text-pink-400 transition-colors duration-300">Multi-Language Support</h3>
              <p className="text-gray-400 leading-relaxed">Generate captions in multiple languages including English, Hindi, Bengali, Marathi, and more to reach a global audience.</p>
            </div>
            
            <div className="bg-black/30 backdrop-blur-lg p-8 rounded-2xl shadow-[0_0_30px_rgba(0,0,0,0.3)] border border-white/10 hover:border-pink-500/50 hover:shadow-[0_0_30px_rgba(236,72,153,0.3)] transition-all duration-300 group" data-aos="fade-up" data-aos-delay="300">
              <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-indigo-500 text-white rounded-2xl flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform duration-300 shadow-[0_0_20px_rgba(236,72,153,0.5)]">
                <FaMusic size={28} />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-textLight group-hover:text-pink-400 transition-colors duration-300">Smart Music Suggestions</h3>
              <p className="text-gray-400 leading-relaxed">Get trending background music recommendations based on your content's mood and vibe to enhance engagement and emotional impact.</p>
            </div>
            
            <div className="bg-black/30 backdrop-blur-lg p-8 rounded-2xl shadow-[0_0_30px_rgba(0,0,0,0.3)] border border-white/10 hover:border-pink-500/50 hover:shadow-[0_0_30px_rgba(236,72,153,0.3)] transition-all duration-300 group" data-aos="fade-up" data-aos-delay="400">
              <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-indigo-500 text-white rounded-2xl flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform duration-300 shadow-[0_0_20px_rgba(236,72,153,0.5)]">
                <FaRegStar size={28} />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-textLight group-hover:text-pink-400 transition-colors duration-300">Trending Hashtags</h3>
              <p className="text-gray-400 leading-relaxed">Automatically generate relevant and trending hashtags to maximize your content's reach and discoverability on social platforms.</p>
            </div>
            
            <div className="bg-black/30 backdrop-blur-lg p-8 rounded-2xl shadow-[0_0_30px_rgba(0,0,0,0.3)] border border-white/10 hover:border-pink-500/50 hover:shadow-[0_0_30px_rgba(236,72,153,0.3)] transition-all duration-300 group" data-aos="fade-up" data-aos-delay="500">
              <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-indigo-500 text-white rounded-2xl flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform duration-300 shadow-[0_0_20px_rgba(236,72,153,0.5)]">
                <FaRegClock size={28} />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-textLight group-hover:text-pink-400 transition-colors duration-300">Time-Saving Automation</h3>
              <p className="text-gray-400 leading-relaxed">Save hours of content creation time with our automated caption and music suggestion tools, allowing you to focus on creating great content.</p>
            </div>
            
            <div className="bg-black/30 backdrop-blur-lg p-8 rounded-2xl shadow-[0_0_30px_rgba(0,0,0,0.3)] border border-white/10 hover:border-pink-500/50 hover:shadow-[0_0_30px_rgba(236,72,153,0.3)] transition-all duration-300 group" data-aos="fade-up" data-aos-delay="600">
              <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-indigo-500 text-white rounded-2xl flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform duration-300 shadow-[0_0_20px_rgba(236,72,153,0.5)]">
                <FaMagic size={28} />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-textLight group-hover:text-pink-400 transition-colors duration-300">One-Click Publishing</h3>
              <p className="text-gray-400 leading-relaxed">Seamlessly publish your content with captions and music directly to your favorite social media platforms with just one click.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Platforms Section */}
      <section className="w-full py-20 relative z-10">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16" data-aos="fade-up">
            <div className="inline-block mb-4">
              <div className="relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-pink-500 to-indigo-500 rounded-lg blur-sm opacity-75"></div>
                <div className="relative bg-black px-6 py-2 rounded-lg border border-white/10">
                  <span className="text-white font-semibold">INTEGRATIONS</span>
                </div>
              </div>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-textLight">
              Works with Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 animate-gradient">Favorite Platforms</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">Seamlessly integrate with all major social media platforms to enhance your online presence.</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 max-w-5xl mx-auto" data-aos="fade-up">
            <div className="bg-black/30 backdrop-blur-lg p-6 rounded-2xl border border-white/10 flex flex-col items-center justify-center hover:border-pink-500/50 hover:scale-105 hover:shadow-[0_0_30px_rgba(236,72,153,0.3)] transition-all duration-300 group">
              <div className="relative">
                <div className="absolute -inset-3 bg-pink-500/20 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <FaInstagram className="text-5xl text-pink-500 mb-3 relative z-10" />
              </div>
              <h3 className="text-lg font-bold text-textLight group-hover:text-pink-400 transition-colors duration-300">Instagram</h3>
            </div>
            
            <div className="bg-black/30 backdrop-blur-lg p-6 rounded-2xl border border-white/10 flex flex-col items-center justify-center hover:border-pink-500/50 hover:scale-105 hover:shadow-[0_0_30px_rgba(236,72,153,0.3)] transition-all duration-300 group">
              <div className="relative">
                <div className="absolute -inset-3 bg-white/20 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <FaTiktok className="text-5xl text-white mb-3 relative z-10" />
              </div>
              <h3 className="text-lg font-bold text-textLight group-hover:text-pink-400 transition-colors duration-300">TikTok</h3>
            </div>
            
            <div className="bg-black/30 backdrop-blur-lg p-6 rounded-2xl border border-white/10 flex flex-col items-center justify-center hover:border-pink-500/50 hover:scale-105 hover:shadow-[0_0_30px_rgba(236,72,153,0.3)] transition-all duration-300 group">
              <div className="relative">
                <div className="absolute -inset-3 bg-red-600/20 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <FaYoutube className="text-5xl text-red-600 mb-3 relative z-10" />
              </div>
              <h3 className="text-lg font-bold text-textLight group-hover:text-pink-400 transition-colors duration-300">YouTube</h3>
            </div>

            <div className="bg-black/30 backdrop-blur-lg p-6 rounded-2xl border border-white/10 flex flex-col items-center justify-center hover:border-pink-500/50 hover:scale-105 hover:shadow-[0_0_30px_rgba(236,72,153,0.3)] transition-all duration-300 group">
              <div className="relative">
                <div className="absolute -inset-3 bg-green-500/20 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <FaWhatsapp className="text-5xl text-green-500 mb-3 relative z-10" />
              </div>
              <h3 className="text-lg font-bold text-textLight group-hover:text-pink-400 transition-colors duration-300">WhatsApp</h3>
            </div>

            <div className="bg-black/30 backdrop-blur-lg p-6 rounded-2xl border border-white/10 flex flex-col items-center justify-center hover:border-pink-500/50 hover:scale-105 hover:shadow-[0_0_30px_rgba(236,72,153,0.3)] transition-all duration-300 group">
              <div className="relative">
                <div className="absolute -inset-3 bg-blue-400/20 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <FaTwitter className="text-5xl text-blue-400 mb-3 relative z-10" />
              </div>
              <h3 className="text-lg font-bold text-textLight group-hover:text-pink-400 transition-colors duration-300">X</h3>
            </div>

            <div className="bg-black/30 backdrop-blur-lg p-6 rounded-2xl border border-white/10 flex flex-col items-center justify-center hover:border-pink-500/50 hover:scale-105 hover:shadow-[0_0_30px_rgba(236,72,153,0.3)] transition-all duration-300 group">
              <div className="relative">
                <div className="absolute -inset-3 bg-gray-200/20 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <SiThreads className="text-5xl text-gray-200 mb-3 relative z-10" />
              </div>
              <h3 className="text-lg font-bold text-textLight group-hover:text-pink-400 transition-colors duration-300">Threads</h3>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-32 relative z-10">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto bg-black/40 backdrop-blur-xl p-12 rounded-3xl border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.3)] relative overflow-hidden" data-aos="fade-up">
            {/* Glow effects */}
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-pink-500/30 rounded-full filter blur-3xl"></div>
            <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-indigo-500/30 rounded-full filter blur-3xl"></div>
            
            {/* Grid lines */}
            <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
            
            <div className="relative z-10 text-center">
              <h2 className="text-3xl md:text-5xl font-bold mb-6 text-textLight">
                Ready to Transform Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 animate-gradient">Content Creation?</span>
              </h2>
              <p className="text-xl text-gray-300 mb-10 max-w-3xl mx-auto">Join thousands of creators using AI to boost your social media presence and save hours of work every week.</p>
              
              <div className="relative group inline-block">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-pink-500 to-indigo-500 rounded-full opacity-75 blur-sm group-hover:opacity-100 transition duration-500 group-hover:duration-200 animate-pulse-slow"></div>
                <Link 
                  to="/dashboard" 
                  className="relative bg-black text-white font-bold py-5 px-12 rounded-full hover:shadow-[0_0_30px_rgba(236,72,153,0.7)] hover:scale-105 transition-all duration-300 text-xl inline-flex items-center"
                >
                  <FaMagic className="mr-3" /> Get Started for Free
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;