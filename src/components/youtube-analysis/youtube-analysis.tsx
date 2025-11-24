"use client"

import * as React from "react"
import { useState } from "react"
import { type YouTubeComment } from "@/types/youtube"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { CommentTable } from "./comment-table"
import { AnalysisResults } from "./analysis-results"
import { useToast } from "@/components/ui/use-toast"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import { Card, CardContent } from "@/components/ui/card"
import { Search, Download } from "lucide-react"

interface AnalysisData {
  comments: YouTubeComment[]
  total: number
}

export function YouTubeAnalysis() {
  const [videoUrl, setVideoUrl] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [data, setData] = useState<AnalysisData | null>(null)
  const { toast } = useToast()

  const handleAnalyze = async () => {
    try {
      setIsLoading(true)
      const response = await fetch("/api/youtube-comments", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ videoUrl }),
      })

      if (!response.ok) {
        throw new Error("请求失败")
      }

      const result = await response.json()
      setData(result)
    } catch (error) {
      toast({
        title: "错误",
        description: "分析过程中发生错误，请重试",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleExport = () => {
    if (!data?.comments) return

    const csv = [
      ["作者", "原文", "翻译", "情感", "分类", "关键词", "点赞数", "发布时间"],
      ...data.comments.map((comment) => [
        comment.author,
        comment.originalText,
        comment.translatedText,
        comment.sentiment,
        comment.category,
        comment.keywords.join(", "),
        comment.likeCount,
        comment.publishedAt,
      ]),
    ]
      .map((row) => row.map((cell) => `"${String(cell)}"`).join(","))
      .join("\n")

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" })
    const link = document.createElement("a")
    link.href = URL.createObjectURL(blob)
    link.download = "youtube-comments-analysis.csv"
    link.click()
  }

  return (
    <div className="flex flex-col min-h-screen">
      {/* 固定在顶部的标题和输入框 */}
      <div className="fixed top-0 left-0 right-0 bg-white z-10 border-b shadow-sm">
        <div className="container mx-auto py-4">
          <h1 className="text-3xl font-bold mb-4">YouTube 评论分析</h1>
          <Card className="border-0 shadow-lg">
            <CardContent className="pt-6">
              <div className="flex gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
                  <Input
                    placeholder="请输入 YouTube 视频链接"
                    value={videoUrl}
                    onChange={(e) => setVideoUrl(e.target.value)}
                    className="pl-10 h-10 border-2 focus:border-blue-500 transition-colors"
                  />
                </div>
                <Button
                  onClick={handleAnalyze}
                  disabled={isLoading}
                  className="h-10 px-8 bg-blue-600 hover:bg-blue-700"
                >
                  {isLoading ? <LoadingSpinner /> : "开始分析"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* 主要内容区域，添加上边距以避免被固定头部遮挡 */}
      <div className="flex-1 mt-[180px] mb-[120px] container mx-auto">
        {data && <CommentTable data={data.comments} />}
      </div>

      {/* 固定在底部的分析结果 */}
      {data && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t shadow-lg">
          <div className="container mx-auto py-4">
            <div className="flex items-center justify-between gap-8">
              <div className="flex-1">
                <AnalysisResults data={data.comments} />
              </div>
              <Button
                onClick={handleExport}
                className="bg-green-600 hover:bg-green-700 h-12 px-6 flex items-center gap-2 self-start"
              >
                <Download className="w-5 h-5" />
                导出 CSV
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
