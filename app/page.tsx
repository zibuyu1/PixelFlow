import MainPage from '@/components/MainPage'

// 导出静态生成配置
export const generateStaticParams = async () => {
  return []
}

export const revalidate = 86400 // 24小时重新生成

export default function Home() {
  return (
    <main>
      <MainPage />
    </main>
  )
}
