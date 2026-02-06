'use client'

import { useState, useEffect } from 'react'
import ImageEditor from './ImageEditor'

// 风格数据
const artStyles = [
  {
    id: 'digital',
    name: '数字艺术',
    description: '现代数字创作风格',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=digital%20art%20abstract%20geometric%20composition%20with%20vibrant%20colors&image_size=landscape_16_9',
  },
  {
    id: 'vintage',
    name: '复古风格',
    description: '怀旧复古艺术效果',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=vintage%20style%20art%20retro%20photography%20with%20warm%20tones&image_size=landscape_16_9',
  },
  {
    id: 'glitch',
    name: '故障艺术',
    description: '数字故障美学效果',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=glitch%20art%20digital%20distortion%20with%20RGB%20color%20separation&image_size=landscape_16_9',
  },
  {
    id: 'watercolor',
    name: '水彩风格',
    description: '柔和水彩艺术效果',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=watercolor%20painting%20style%20artwork%20with%20soft%20colors&image_size=landscape_16_9',
  },
]

// 工具数据
const creatorTools = [
  {
    id: 'editor',
    name: '图像编辑器',
    description: '强大的图像编辑工具，支持多种滤镜效果',
    icon: '🎨',
  },
  {
    id: 'ai-generator',
    name: 'AI 生成器',
    description: '基于文本提示生成独特的艺术作品',
    icon: '🤖',
  },
  {
    id: 'style-transfer',
    name: '风格迁移',
    description: '将不同艺术风格应用到您的图像',
    icon: '✨',
  },
  {
    id: 'minting',
    name: 'NFT 铸造',
    description: '将您的艺术作品铸造为 NFT',
    icon: '🖼️',
  },
]

// 铸造流程步骤
const mintingSteps = [
  {
    step: 1,
    title: '创建艺术作品',
    description: '使用我们的工具创建或上传您的艺术作品',
  },
  {
    step: 2,
    title: '添加元数据',
    description: '为您的作品添加标题、描述和属性',
  },
  {
    step: 3,
    title: '选择区块链',
    description: '选择您想要铸造 NFT 的区块链网络',
  },
  {
    step: 4,
    title: '完成铸造',
    description: '确认交易并完成 NFT 铸造过程',
  },
]

export default function LandingPage() {
  const [showEditor, setShowEditor] = useState(false)
  const [activeStyle, setActiveStyle] = useState(artStyles[0])
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  if (showEditor) {
    return <ImageEditor />
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white overflow-x-hidden">
      {/* 导航栏 */}
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-gray-950/90 backdrop-blur-md py-3 shadow-lg' : 'bg-transparent py-5'}`}
      >
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center">
              <span className="text-xl font-bold">F</span>
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">FreeVintage</h1>
          </div>
          
          <nav className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-gray-300 hover:text-white transition-colors">功能</a>
            <a href="#gallery" className="text-gray-300 hover:text-white transition-colors">画廊</a>
            <a href="#tools" className="text-gray-300 hover:text-white transition-colors">工具</a>
            <a href="#minting" className="text-gray-300 hover:text-white transition-colors">铸造</a>
          </nav>
          
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setShowEditor(true)}
              className="px-6 py-2 rounded-full bg-gradient-to-r from-violet-500 to-cyan-500 hover:from-violet-600 hover:to-cyan-600 transition-all transform hover:scale-105"
            >
              开始创作
            </button>
          </div>
        </div>
      </header>

      {/* 英雄区域 */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-violet-900/20 to-gray-950"></div>
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=digital%20art%20abstract%20background%20with%20vibrant%20colors%20and%20geometric%20shapes&image_size=landscape_16_9')] bg-cover bg-center opacity-20"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              <span className="block">释放你的</span>
              <span className="bg-gradient-to-r from-violet-400 via-cyan-400 to-pink-400 bg-clip-text text-transparent">创意潜能</span>
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              FreeVintage 是一个强大的生成艺术平台，让你轻松创建、编辑和铸造独特的数字艺术作品。
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => setShowEditor(true)}
                className="px-8 py-3 rounded-full bg-gradient-to-r from-violet-500 to-cyan-500 hover:from-violet-600 hover:to-cyan-600 transition-all transform hover:scale-105 text-lg font-medium"
              >
                立即创作
              </button>
              <button className="px-8 py-3 rounded-full border border-gray-700 hover:border-gray-400 transition-all text-lg font-medium">
                探索画廊
              </button>
            </div>
          </div>
        </div>

        {/* 装饰元素 */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-gray-950 to-transparent"></div>
      </section>

      {/* 特色功能 */}
      <section id="features" className="py-20 bg-gray-950">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">强大的创作功能</h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              探索我们丰富的工具集，释放你的创造力
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {creatorTools.map((tool) => (
              <div key={tool.id} className="bg-gray-900 rounded-xl p-6 hover:bg-gray-850 transition-all transform hover:-translate-y-1 hover:shadow-lg hover:shadow-violet-900/20 border border-gray-800">
                <div className="text-4xl mb-4">{tool.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{tool.name}</h3>
                <p className="text-gray-400">{tool.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 风格画廊 */}
      <section id="gallery" className="py-20 bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">风格画廊</h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              探索不同艺术风格的可能性
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {artStyles.map((style) => (
              <div 
                key={style.id}
                className={`rounded-xl overflow-hidden transition-all cursor-pointer ${activeStyle.id === style.id ? 'ring-2 ring-violet-500 transform scale-105' : 'hover:shadow-xl'}`}
                onClick={() => setActiveStyle(style)}
              >
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={style.image} 
                    alt={style.name}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                  <div className="absolute bottom-0 left-0 p-4">
                    <h3 className="text-lg font-semibold">{style.name}</h3>
                    <p className="text-sm text-gray-300">{style.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* 风格预览 */}
          <div className="mt-16 bg-gray-850 rounded-2xl p-8 border border-gray-800">
            <div className="flex flex-col lg:flex-row gap-8 items-center">
              <div className="lg:w-1/2">
                <img 
                  src={activeStyle.image} 
                  alt={activeStyle.name}
                  className="w-full h-auto rounded-xl shadow-2xl"
                />
              </div>
              <div className="lg:w-1/2">
                <h3 className="text-2xl font-bold mb-4">{activeStyle.name}</h3>
                <p className="text-gray-300 mb-6">{activeStyle.description}</p>
                <button className="px-6 py-2 rounded-full bg-gradient-to-r from-violet-500 to-cyan-500 hover:from-violet-600 hover:to-cyan-600 transition-all">
                  尝试此风格
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI 生成预览 */}
      <section className="py-20 bg-gray-950">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">AI 艺术生成</h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              通过简单的文本提示创建令人惊叹的艺术作品
            </p>
          </div>

          <div className="max-w-4xl mx-auto bg-gray-900 rounded-2xl p-8 border border-gray-800">
            <div className="mb-6">
              <label className="block text-gray-300 mb-2">输入提示词</label>
              <input 
                type="text" 
                placeholder="例如：futuristic cityscape with neon lights"
                className="w-full px-4 py-3 rounded-lg bg-gray-850 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-violet-500 text-white"
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <select className="px-4 py-3 rounded-lg bg-gray-850 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-violet-500 text-white">
                <option>风格：数字艺术</option>
                <option>风格：复古</option>
                <option>风格：故障艺术</option>
                <option>风格：水彩</option>
              </select>
              <select className="px-4 py-3 rounded-lg bg-gray-850 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-violet-500 text-white">
                <option>尺寸：1024x1024</option>
                <option>尺寸：1024x1536</option>
                <option>尺寸：1536x1024</option>
              </select>
              <button className="px-4 py-3 rounded-lg bg-gradient-to-r from-violet-500 to-cyan-500 hover:from-violet-600 hover:to-cyan-600 transition-all font-medium">
                生成
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="rounded-lg overflow-hidden bg-gray-850 border border-gray-700">
                  <div className="h-48 bg-gradient-to-br from-violet-900/30 to-cyan-900/30 flex items-center justify-center">
                    <span className="text-gray-400">生成中...</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* NFT 铸造流程 */}
      <section id="minting" className="py-20 bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">NFT 铸造流程</h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              将你的艺术作品铸造为 NFT，分享给世界
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* 连接线 */}
              <div className="hidden md:block absolute top-1/2 left-0 right-0 h-1 bg-gray-800 -translate-y-1/2 z-0"></div>
              
              {/* 步骤 */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
                {mintingSteps.map((step, index) => (
                  <div key={step.step} className="flex flex-col items-center text-center">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center text-xl font-bold mb-4">
                      {step.step}
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                    <p className="text-gray-400 text-sm">{step.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-16 text-center">
              <button className="px-8 py-3 rounded-full bg-gradient-to-r from-violet-500 to-cyan-500 hover:from-violet-600 hover:to-cyan-600 transition-all transform hover:scale-105 text-lg font-medium">
                开始铸造
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA 区域 */}
      <section className="py-20 bg-gradient-to-br from-gray-950 via-violet-900/30 to-gray-950">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6">准备好开始创作了吗？</h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              加入 FreeVintage 社区，释放你的创造力，探索数字艺术的无限可能
            </p>
            <button 
              onClick={() => setShowEditor(true)}
              className="px-8 py-3 rounded-full bg-gradient-to-r from-violet-500 to-cyan-500 hover:from-violet-600 hover:to-cyan-600 transition-all transform hover:scale-105 text-lg font-medium"
            >
              立即开始
            </button>
          </div>
        </div>
      </section>

      {/* 页脚 */}
      <footer className="py-12 bg-gray-950 border-t border-gray-800">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center gap-2 mb-6 md:mb-0">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center">
                <span className="text-sm font-bold">F</span>
              </div>
              <h2 className="text-xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">FreeVintage</h2>
            </div>
            
            <div className="flex flex-wrap justify-center gap-6 mb-6 md:mb-0">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">关于我们</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">使用条款</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">隐私政策</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">联系我们</a>
            </div>
            
            <div className="text-gray-400">
              © 2026 FreeVintage. 保留所有权利
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
