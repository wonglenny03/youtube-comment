import * as React from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Youtube, MessageSquare, BarChart2, Download } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="bg-blue-50 py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl font-normal text-gray-900 mb-6">
              YouTube 评论分析
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              使用 AI 智能分析 YouTube 视频评论，获取深度洞察
            </p>
            <Link href="/youtube-analysis">
              <Button
                size="lg"
                className="h-12 px-8 text-base bg-blue-600 hover:bg-blue-700 shadow-md hover:shadow-lg transition-all"
              >
                开始分析
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-20 container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
            <CardContent className="pt-8 px-6">
              <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mb-6">
                <Youtube className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-medium text-gray-900 mb-3">
                评论抓取
              </h3>
              <p className="text-gray-600">
                轻松抓取 YouTube 视频评论，最多支持 300 条评论数据分析。
              </p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
            <CardContent className="pt-8 px-6">
              <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mb-6">
                <MessageSquare className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-xl font-medium text-gray-900 mb-3">
                智能翻译
              </h3>
              <p className="text-gray-600">
                自动将评论翻译成中文，支持多语言识别，确保准确理解。
              </p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
            <CardContent className="pt-8 px-6">
              <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center mb-6">
                <BarChart2 className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-xl font-medium text-gray-900 mb-3">
                深度分析
              </h3>
              <p className="text-gray-600">
                提供情感分析、评论分类和关键词提取，深入了解用户反馈。
              </p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
            <CardContent className="pt-8 px-6">
              <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center mb-6">
                <Download className="w-6 h-6 text-orange-600" />
              </div>
              <h3 className="text-xl font-medium text-gray-900 mb-3">
                数据导出
              </h3>
              <p className="text-gray-600">
                支持导出分析结果为 CSV 格式，方便进一步处理数据。
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* How it works */}
      <div className="bg-gray-50 py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-normal text-center text-gray-900 mb-16">
            使用步骤
          </h2>
          <div className="grid md:grid-cols-3 gap-12 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-blue-600 text-white text-xl font-medium flex items-center justify-center mx-auto mb-6">
                1
              </div>
              <h3 className="text-xl font-medium text-gray-900 mb-3">
                输入视频链接
              </h3>
              <p className="text-gray-600">
                复制 YouTube 视频链接，粘贴到分析工具中
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-blue-600 text-white text-xl font-medium flex items-center justify-center mx-auto mb-6">
                2
              </div>
              <h3 className="text-xl font-medium text-gray-900 mb-3">
                AI 智能分析
              </h3>
              <p className="text-gray-600">系统自动抓取评论并进行深度分析</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-blue-600 text-white text-xl font-medium flex items-center justify-center mx-auto mb-6">
                3
              </div>
              <h3 className="text-xl font-medium text-gray-900 mb-3">
                查看分析结果
              </h3>
              <p className="text-gray-600">获取详细的数据分析报告</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
