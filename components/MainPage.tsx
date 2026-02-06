'use client'

import Image from 'next/image'
import ImageEditor from './ImageEditor'
import CaseShowcase from './CaseShowcase'
import { ImageComparison } from './CaseShowcase'

export default function MainPage() {
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* 头部 */}
      <header className="bg-gray-900 border-b border-gray-800 sticky top-0 z-50">
        <div className="container mx-auto px-3 md:px-4 py-3 md:py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 md:gap-3">
              <div className="w-9 h-9 md:w-10 md:h-10 rounded-lg overflow-hidden">
                <Image 
                  src="/logo.png" 
                  alt="PixelFlow Logo" 
                  width={40} 
                  height={40} 
                  className="w-full h-full object-contain"
                />
              </div>
              <h1 className="text-xl md:text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">PixelFlow</h1>
            </div>
            <nav className="hidden md:flex items-center gap-4">
              <a 
                href="#editor" 
                className="px-5 py-2 rounded-full bg-gradient-to-r from-violet-500 to-cyan-500 hover:from-violet-600 hover:to-cyan-600 transition-all transform hover:scale-105 text-sm font-medium"
              >
                Start Creating
              </a>
              <a href="#features" className="text-gray-300 hover:text-white transition-colors px-3 py-2">Features</a>
              <a href="#tools" className="text-gray-300 hover:text-white transition-colors px-3 py-2">Tools</a>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero 区域 */}
      <section className="py-20 md:py-28 bg-gradient-to-br from-gray-950 via-violet-900/30 to-cyan-900/20 relative overflow-hidden">
        {/* 背景装饰 */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-pink-500/10 rounded-full blur-3xl animate-pulse delay-2000"></div>
        </div>
        
        {/* 网格线装饰 */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMyMDIwMjAiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzAgMEw2MCAzMCIvPjxwYXRoIGQ9Ik0wIDMwTDMwIDYwIi8+PHBhdGggZD0iTTMwIDYwTDYwIDMwIi8+PHBhdGggZD0iTTAgMzBMMzAgMCIvPjwvZz48L2c+PC9zdmc+')]"></div>
        
        <div className="container mx-auto px-3 md:px-4 relative z-10">
          <div className="max-w-5xl mx-auto text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full px-4 py-1.5 mb-8 text-xs font-semibold text-cyan-300 animate-fade-in">
              <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></span>
              Free Photo Editor
              <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse delay-300"></span>
            </div>
            
            {/* Title */}
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-8 md:mb-12 leading-tight">
              <span className="block mb-4 md:mb-6 text-white drop-shadow-lg">Professional Photo Editing</span>
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-400 via-cyan-400 to-pink-400 drop-shadow-lg animate-gradient-x">Zero-Cost Creation</span>
            </h1>
            
            {/* Description */}
            <p className="text-sm md:text-xl text-gray-300 mb-8 md:mb-10 max-w-2xl mx-auto leading-relaxed">
              PixelFlow provides you with a fully-featured photo editing platform, from basic adjustments to advanced filters, unlocking your creative potential. No paid subscriptions required, start creating now.
            </p>
            
            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 md:gap-5 justify-center">
              <a 
                href="#editor" 
                className="px-8 md:px-10 py-3 md:py-4 rounded-full bg-gradient-to-r from-violet-500 to-cyan-500 hover:from-violet-600 hover:to-cyan-600 transition-all transform hover:scale-105 text-sm md:text-lg font-medium relative overflow-hidden group"
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  Start Creating
                  <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </span>
                <span className="absolute -right-10 -top-10 bg-white/10 text-white text-xs font-bold px-8 py-2 rotate-45 transform transition-all duration-300 group-hover:bg-white/20 group-hover:right-0 group-hover:top-0 group-hover:rotate-0">
                  Try Now
                </span>
                <span className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
              </a>
              <a 
                href="#features" 
                className="px-8 md:px-10 py-3 md:py-4 rounded-full border border-gray-700 hover:border-gray-400 transition-all text-sm md:text-lg font-medium relative overflow-hidden group hover:bg-white/5"
              >
                <span className="relative z-10">Learn More</span>
                <span className="absolute inset-0 bg-gradient-to-r from-violet-500/10 to-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
              </a>
            </div>
            
            {/* Trust Indicators */}
            <div className="mt-12 md:mt-16 flex flex-wrap justify-center gap-6 md:gap-8 items-center">
              <div className="text-xs text-gray-400">Trusted by 100,000+ Creators</div>
              <div className="h-4 w-px bg-gray-700"></div>
              <div className="text-xs text-gray-400">No Registration Required</div>
              <div className="h-4 w-px bg-gray-700"></div>
              <div className="text-xs text-gray-400">Unlimited Free Usage</div>
            </div>
          </div>
        </div>
      </section>

      {/* Editor Section */}
      <section id="editor" className="py-12 md:py-16 bg-gray-900">
        <div className="container mx-auto px-3 md:px-4">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-2xl md:text-3xl font-bold mb-3 md:mb-4">Free All-in-One Photo Editor</h2>
            <p className="text-sm md:text-gray-300 max-w-2xl mx-auto">
              A completely free, fully-featured editing tool with multiple filter effects and parameter adjustments to unleash your creativity
            </p>
          </div>
          <div className="bg-gray-850 rounded-xl border border-gray-800 overflow-hidden shadow-xl h-[500px] sm:h-[600px] md:h-[700px] lg:h-[800px]">
            <ImageEditor />
          </div>
        </div>
      </section>

      {/* Case Showcase */}
      <section id="cases" className="py-12 md:py-16 bg-gray-950">
        <div className="container mx-auto px-3 md:px-4">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-2xl md:text-3xl font-bold mb-3 md:mb-4">Effect Showcase</h2>
            <p className="text-sm md:text-gray-300 max-w-2xl mx-auto">
              Explore how our rich filter effects apply in different scenarios
            </p>
          </div>
          <CaseShowcase />
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-16 md:py-20 bg-gray-950">
        <div className="container mx-auto px-3 md:px-4">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-2xl md:text-3xl font-bold mb-3 md:mb-4">Free Core Features</h2>
            <p className="text-sm md:text-gray-300 max-w-2xl mx-auto">
              We offer comprehensive free editing features, from basic adjustments to advanced creative effects, all available for free
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            <div className="bg-gray-900 rounded-xl p-5 md:p-6 border border-gray-800 hover:bg-gray-850 transition-all transform hover:-translate-y-1 hover:shadow-lg hover:shadow-violet-900/20 relative overflow-hidden">
              <div className="absolute top-2 md:top-3 right-2 md:right-3 bg-green-500/20 text-green-400 text-xs font-bold px-2 md:px-3 py-0.5 md:py-1 rounded-full">
                Free
              </div>
              <div className="text-3xl md:text-4xl mb-3 md:mb-4">🎨</div>
              <h3 className="text-lg md:text-xl font-semibold mb-1.5 md:mb-2">Rich Filter Effects</h3>
              <p className="text-xs md:text-gray-400">30+ professional filters, including vintage film, cyberpunk, glitch art, oil painting styles, and more. One-click application for instant photo enhancement</p>
            </div>
            <div className="bg-gray-900 rounded-xl p-5 md:p-6 border border-gray-800 hover:bg-gray-850 transition-all transform hover:-translate-y-1 hover:shadow-lg hover:shadow-violet-900/20 relative overflow-hidden">
              <div className="absolute top-2 md:top-3 right-2 md:right-3 bg-green-500/20 text-green-400 text-xs font-bold px-2 md:px-3 py-0.5 md:py-1 rounded-full">
                Free
              </div>
              <div className="text-3xl md:text-4xl mb-3 md:mb-4">⚙️</div>
              <h3 className="text-lg md:text-xl font-semibold mb-1.5 md:mb-2">Precise Parameter Adjustments</h3>
              <p className="text-xs md:text-gray-400">Each filter supports 0-100% intensity adjustment, combined with basic parameters like brightness, contrast, and saturation for fully personalized visual effects</p>
            </div>
            <div className="bg-gray-900 rounded-xl p-5 md:p-6 border border-gray-800 hover:bg-gray-850 transition-all transform hover:-translate-y-1 hover:shadow-lg hover:shadow-violet-900/20 relative overflow-hidden">
              <div className="absolute top-2 md:top-3 right-2 md:right-3 bg-green-500/20 text-green-400 text-xs font-bold px-2 md:px-3 py-0.5 md:py-1 rounded-full">
                Free
              </div>
              <div className="text-3xl md:text-4xl mb-3 md:mb-4">💨</div>
              <h3 className="text-lg md:text-xl font-semibold mb-1.5 md:mb-2">Real-time Preview</h3>
              <p className="text-xs md:text-gray-400">Instantly see effect changes when adjusting any parameter, no rendering wait time, making your creative process smoother and more efficient</p>
            </div>
            <div className="bg-gray-900 rounded-xl p-5 md:p-6 border border-gray-800 hover:bg-gray-850 transition-all transform hover:-translate-y-1 hover:shadow-lg hover:shadow-violet-900/20 relative overflow-hidden">
              <div className="absolute top-2 md:top-3 right-2 md:right-3 bg-green-500/20 text-green-400 text-xs font-bold px-2 md:px-3 py-0.5 md:py-1 rounded-full">
                Free
              </div>
              <div className="text-3xl md:text-4xl mb-3 md:mb-4">📤</div>
              <h3 className="text-lg md:text-xl font-semibold mb-1.5 md:mb-2">Multiple Export Formats</h3>
              <p className="text-xs md:text-gray-400">Support for exporting to common formats like JPG, PNG, WebP, with adjustable export quality and size for social media, printing, and other use cases</p>
            </div>
          </div>
        </div>
      </section>

      {/* More Tools */}
      <section id="tools" className="py-16 md:py-20 bg-gray-900">
        <div className="container mx-auto px-3 md:px-4">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-2xl md:text-3xl font-bold mb-3 md:mb-4">AI Creative Tools</h2>
            <p className="text-sm md:text-gray-300 max-w-2xl mx-auto">
              Unlock AI&apos;s powerful creativity and generate stunning artistic effects with one click
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            <div className="bg-gray-850 rounded-xl overflow-hidden border border-gray-700 hover:border-cyan-500 transition-all transform hover:-translate-y-1 hover:shadow-lg hover:shadow-cyan-900/20 cursor-pointer flex flex-col">
              <div className="p-1.5 md:p-2">
                <ImageComparison
                  processedImage="https://ailogocreator-dev.oss-cn-shanghai.aliyuncs.com/imagescene/2025/12/29/10/files/f8337819-1191-4e98-a4f6-0c44c175dbf8-33e8b48b_q40.webp"
                  originalImage="https://ailogocreator-dev.oss-cn-shanghai.aliyuncs.com/imagescene/2025/12/29/10/files/12619f42-1d83-48d0-b02f-95b9baa08b83-08247a12_q40.webp"
                  alt="Ghibli AI Generator"
                />
              </div>
              <div className="px-3 md:px-4 py-1.5 md:py-2 bg-gray-800/50 border-t border-gray-700 flex-1 flex flex-col justify-center">
                <div className="flex flex-col md:flex-row justify-between items-center gap-2">
                  <h3 className="text-sm font-semibold text-white hover:text-cyan-400 transition-colors">🎨 Ghibli AI Generator</h3>
                  <a href="https://www.ailogocreator.io/ai-tools/ghibli-ai" target="_blank" rel="noopener noreferrer" className="shrink-0 inline-block px-3 py-1 bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-400 text-xs font-medium rounded-lg transition-colors">
                    Try Now
                  </a>
                </div>
                <p className="text-xs text-gray-400 mt-1 text-center md:text-left">Transform photos into Miyazaki-style animation effects</p>
              </div>
            </div>
            <div className="bg-gray-850 rounded-xl overflow-hidden border border-gray-700 hover:border-cyan-500 transition-all transform hover:-translate-y-1 hover:shadow-lg hover:shadow-cyan-900/20 cursor-pointer flex flex-col">
              <div className="p-1.5 md:p-2">
                <ImageComparison
                  processedImage="https://ailogocreator-dev.oss-cn-shanghai.aliyuncs.com/imagescene/f181ac1d-f8a4-4be5-ad25-944d18652733_400.webp"
                  originalImage="https://ailogocreator-dev.oss-cn-shanghai.aliyuncs.com/imagescene/3f7d3dcf-b8b7-4ab2-8773-e551a506a081_400.webp"
                  alt="Keith Haring Pop Art"
                />
              </div>
              <div className="px-3 md:px-4 py-1.5 md:py-2 bg-gray-800/50 border-t border-gray-700 flex-1 flex flex-col justify-center">
                <div className="flex flex-col md:flex-row justify-between items-center gap-2">
                  <h3 className="text-sm font-semibold text-white hover:text-cyan-400 transition-colors">✨ Keith Haring Pop Art</h3>
                  <a href="https://www.ailogocreator.io/ai-tools/keith-haring-pop-art" target="_blank" rel="noopener noreferrer" className="shrink-0 inline-block px-3 py-1 bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-400 text-xs font-medium rounded-lg transition-colors">
                    Try Now
                  </a>
                </div>
                <p className="text-xs text-gray-400 mt-1 text-center md:text-left">Generate classic Keith Haring style pop art</p>
              </div>
            </div>
            <div className="bg-gray-850 rounded-xl overflow-hidden border border-gray-700 hover:border-cyan-500 transition-all transform hover:-translate-y-1 hover:shadow-lg hover:shadow-cyan-900/20 cursor-pointer flex flex-col">
              <div className="p-1.5 md:p-2">
                <ImageComparison
                  processedImage="https://ailogocreator-dev.oss-cn-shanghai.aliyuncs.com/imagescene/2025/12/29/13/files/1a8fa165-5ed3-4aa7-b501-b7b4d7e0a7d9-a6c75f1c_q40.webp"
                  originalImage="https://ailogocreator-dev.oss-cn-shanghai.aliyuncs.com/imagescene/2025/12/29/13/files/b2dd878c-b426-4b3a-add1-60bdc045491f-ecfd41df_q40.webp"
                  alt="Funko Pop Generator"
                />
              </div>
              <div className="px-3 md:px-4 py-1.5 md:py-2 bg-gray-800/50 border-t border-gray-700 flex-1 flex flex-col justify-center">
                <div className="flex flex-col md:flex-row justify-between items-center gap-2">
                  <h3 className="text-sm font-semibold text-white hover:text-cyan-400 transition-colors">🎭 Funko Pop Generator</h3>
                  <a href="https://www.ailogocreator.io/ai-tools/funko-pop-generator" target="_blank" rel="noopener noreferrer" className="shrink-0 inline-block px-3 py-1 bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-400 text-xs font-medium rounded-lg transition-colors">
                    Try Now
                  </a>
                </div>
                <p className="text-xs text-gray-400 mt-1 text-center md:text-left">Transform photos into cute Funko Pop style</p>
              </div>
            </div>
            <div className="bg-gray-850 rounded-xl overflow-hidden border border-gray-700 hover:border-cyan-500 transition-all transform hover:-translate-y-1 hover:shadow-lg hover:shadow-cyan-900/20 cursor-pointer flex flex-col">
              <div className="p-1.5 md:p-2">
                <ImageComparison
                  originalImage="https://ailogocreator-dev.oss-cn-shanghai.aliyuncs.com/imagescene/2025/12/29/13/files/11f85eed-555e-4561-8ada-92190b68975f-99b56375_q40.webp"
                  processedImage="https://ailogocreator-dev.oss-cn-shanghai.aliyuncs.com/imagescene/2025/12/29/13/files/9b2c00ce-b1ce-4816-93aa-18ae0983f56a-d57b7971_q40.webp"
                  alt="LINE-Style Sticker Generator"
                />
              </div>
              <div className="px-3 md:px-4 py-1.5 md:py-2 bg-gray-800/50 border-t border-gray-700 flex-1 flex flex-col justify-center">
                <div className="flex flex-col md:flex-row justify-between items-center gap-2">
                  <h3 className="text-sm font-semibold text-white hover:text-cyan-400 transition-colors">📱 LINE-Style Sticker Generator</h3>
                  <a href="https://www.ailogocreator.io/ai-tools/line-style-sticker" target="_blank" rel="noopener noreferrer" className="shrink-0 inline-block px-3 py-1 bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-400 text-xs font-medium rounded-lg transition-colors">
                    Try Now
                  </a>
                </div>
                <p className="text-xs text-gray-400 mt-1 text-center md:text-left">Create cute LINE-style stickers</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* User Reviews */}
      <section className="py-16 md:py-20 bg-gradient-to-br from-gray-950 via-violet-900/10 to-gray-950">
        <div className="container mx-auto px-3 md:px-4">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-2xl md:text-3xl font-bold mb-3 md:mb-4">User Reviews</h2>
            <p className="text-sm md:text-gray-300 max-w-2xl mx-auto">
              See what our users say about PixelFlow
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            <div className="bg-gray-850/50 backdrop-blur-sm rounded-xl p-5 md:p-6 border border-gray-700 hover:border-violet-500 transition-all transform hover:-translate-y-1 hover:shadow-lg hover:shadow-violet-900/20">
              <div className="text-yellow-400 text-xl md:text-2xl mb-3 md:mb-4">⭐⭐⭐⭐⭐</div>
              <p className="text-sm md:text-gray-300 mb-5 md:mb-6">
                &quot;PixelFlow&apos;s filter effects are excellent, especially the vintage style filters that instantly give my photos a cinematic feel. The interface is simple and intuitive, making it my go-to tool for daily photo editing.&quot;
              </p>
              <div className="flex items-center gap-2 md:gap-3">
                <div className="w-8 h-8 md:w-10 md:h-10 bg-gradient-to-br from-violet-500 to-cyan-500 rounded-full flex items-center justify-center text-white font-semibold text-xs md:text-sm">
                  L
                </div>
                <div>
                  <h4 className="font-semibold text-white text-sm md:text-base">Ms. Li</h4>
                  <p className="text-gray-400 text-xs md:text-sm">Photography Enthusiast</p>
                </div>
              </div>
            </div>
            <div className="bg-gray-850/50 backdrop-blur-sm rounded-xl p-5 md:p-6 border border-gray-700 hover:border-violet-500 transition-all transform hover:-translate-y-1 hover:shadow-lg hover:shadow-violet-900/20">
              <div className="text-yellow-400 text-xl md:text-2xl mb-3 md:mb-4">⭐⭐⭐⭐⭐</div>
              <p className="text-sm md:text-gray-300 mb-5 md:mb-6">
                &quot;As a designer, I often need to quickly process image effects. PixelFlow&apos;s real-time preview feature is very practical, allowing me to immediately see the adjusted effects and greatly improving my work efficiency.&quot;
              </p>
              <div className="flex items-center gap-2 md:gap-3">
                <div className="w-8 h-8 md:w-10 md:h-10 bg-gradient-to-br from-violet-500 to-cyan-500 rounded-full flex items-center justify-center text-white font-semibold text-xs md:text-sm">
                  Z
                </div>
                <div>
                  <h4 className="font-semibold text-white text-sm md:text-base">Mr. Zhang</h4>
                  <p className="text-gray-400 text-xs md:text-sm">UI Designer</p>
                </div>
              </div>
            </div>
            <div className="bg-gray-850/50 backdrop-blur-sm rounded-xl p-5 md:p-6 border border-gray-700 hover:border-violet-500 transition-all transform hover:-translate-y-1 hover:shadow-lg hover:shadow-violet-900/20">
              <div className="text-yellow-400 text-xl md:text-2xl mb-3 md:mb-4">⭐⭐⭐⭐⭐</div>
              <p className="text-sm md:text-gray-300 mb-5 md:mb-6">
                &quot;The AI tools section is truly amazing, especially the Ghibli style generator that turns my photos into animated movie styles. The export quality is also very high, fully meeting my needs.&quot;
              </p>
              <div className="flex items-center gap-2 md:gap-3">
                <div className="w-8 h-8 md:w-10 md:h-10 bg-gradient-to-br from-violet-500 to-cyan-500 rounded-full flex items-center justify-center text-white font-semibold text-xs md:text-sm">
                  W
                </div>
                <div>
                  <h4 className="font-semibold text-white text-sm md:text-base">Ms. Wang</h4>
                  <p className="text-gray-400 text-xs md:text-sm">Content Creator</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-20 bg-gray-900">
        <div className="container mx-auto px-3 md:px-4">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-2xl md:text-3xl font-bold mb-3 md:mb-4">Frequently Asked Questions</h2>
            <p className="text-sm md:text-gray-300 max-w-2xl mx-auto">
              Learn more about how to use PixelFlow and its features
            </p>
          </div>
          <div className="max-w-3xl mx-auto space-y-5 md:space-y-6">
            <div className="bg-gray-850 rounded-xl p-5 md:p-6 border border-gray-700">
              <h3 className="text-lg md:text-xl font-semibold mb-2 md:mb-3 text-white">How to use filter effects?</h3>
              <p className="text-sm md:text-gray-300">
                After uploading your image, select your preferred filter from the filter library on the right and click to apply. You can also adjust the filter intensity using the slider to achieve the best results.
              </p>
            </div>
            <div className="bg-gray-850 rounded-xl p-5 md:p-6 border border-gray-700">
              <h3 className="text-lg md:text-xl font-semibold mb-2 md:mb-3 text-white">What image formats are supported?</h3>
              <p className="text-sm md:text-gray-300">
                PixelFlow supports common image formats including JPG, PNG, WebP, etc. The system automatically processes uploads to ensure optimal editing results.
              </p>
            </div>
            <div className="bg-gray-850 rounded-xl p-5 md:p-6 border border-gray-700">
              <h3 className="text-lg md:text-xl font-semibold mb-2 md:mb-3 text-white">What is the export quality like?</h3>
              <p className="text-sm md:text-gray-300">
                We use high-quality export algorithms to ensure your images remain clear and sharp after editing. You can choose different export qualities and formats according to your needs.
              </p>
            </div>
            <div className="bg-gray-850 rounded-xl p-5 md:p-6 border border-gray-700">
              <h3 className="text-lg md:text-xl font-semibold mb-2 md:mb-3 text-white">Do AI tools require payment?</h3>
              <p className="text-sm md:text-gray-300">
                All basic editing features and core AI tools in PixelFlow are completely free! Some advanced AI features may require a subscription, but our free version is sufficient for most users&apos; creative needs.
              </p>
            </div>
          </div>
        </div>
      </section>



      {/* 页脚 */}
      {/* <footer className="py-10 md:py-12 bg-gray-950 border-t border-gray-800">
        <div className="container mx-auto px-3 md:px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center gap-2 mb-5 md:mb-0">
              <div className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center">
                <span className="text-xs md:text-sm font-bold">A</span>
              </div>
              <h2 className="text-lg md:text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">PixelFlow</h2>
            </div>
            <div className="flex flex-wrap justify-center gap-4 md:gap-6 mb-5 md:mb-0">
              <a href="#editor" className="text-sm md:text-gray-400 hover:text-white transition-colors">编辑器</a>
              <a href="#features" className="text-sm md:text-gray-400 hover:text-white transition-colors">功能</a>
              <a href="#tools" className="text-sm md:text-gray-400 hover:text-white transition-colors">工具</a>
              <a href="#" className="text-sm md:text-gray-400 hover:text-white transition-colors">关于我们</a>
            </div>
            <div className="text-xs md:text-gray-400">
              © 2026 PixelFlow. 保留所有权利
            </div>
          </div>
        </div>
      </footer> */}
    </div>
  )
}
