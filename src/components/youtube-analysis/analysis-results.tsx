"use client"

import * as React from "react"
import { type YouTubeComment } from "@/types/youtube"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ChevronUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface AnalysisResultsProps {
  data: YouTubeComment[]
}

interface CountMap {
  [key: string]: number
}

export function AnalysisResults({ data }: AnalysisResultsProps) {
  const [isExpanded, setIsExpanded] = React.useState(true)
  const totalComments = data.length

  // 计算情感分布
  const sentimentCount = data.reduce((acc: CountMap, comment) => {
    acc[comment.sentiment] = (acc[comment.sentiment] || 0) + 1
    return acc
  }, {})

  // 计算分类分布
  const categoryCount = data.reduce((acc: CountMap, comment) => {
    acc[comment.category] = (acc[comment.category] || 0) + 1
    return acc
  }, {})

  // 统计关键词
  const keywordCount = data.reduce((acc: CountMap, comment) => {
    comment.keywords.forEach((keyword: string) => {
      acc[keyword] = (acc[keyword] || 0) + 1
    })
    return acc
  }, {})

  // 获取前10个最常见的关键词
  const topKeywords = Object.entries(keywordCount)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 10)

  // 获取前5个最常见的分类
  const topCategories = Object.entries(categoryCount)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5)

  // 计算百分比的辅助函数
  const calculatePercentage = (count: number) => {
    return ((count / totalComments) * 100).toFixed(1)
  }

  return (
    <div className="relative">
      <div className="absolute -top-8 left-1/2 transform -translate-x-1/2">
        <Button
          variant="outline"
          size="icon"
          className="rounded-full bg-white shadow-md hover:shadow-lg transition-all"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <ChevronUp
            className={cn(
              "h-4 w-4 transition-transform duration-300",
              isExpanded ? "rotate-180" : "rotate-0"
            )}
          />
        </Button>
      </div>

      <div className="space-y-4 transition-all duration-300 ease-in-out">
        {/* 情感分析（始终显示） */}
        <div className="grid grid-cols-12 gap-4">
          <div className="col-span-3 p-4 bg-blue-50 rounded-lg">
            <div className="text-blue-600 font-medium">总评论数</div>
            <div className="text-2xl font-semibold mt-1">{totalComments}</div>
          </div>
          <div className="col-span-3 p-4 bg-green-50 rounded-lg">
            <div className="text-green-600 font-medium">正面评论</div>
            <div className="text-2xl font-semibold mt-1">
              {sentimentCount["正面"] || 0} (
              {calculatePercentage(sentimentCount["正面"] || 0)}%)
            </div>
          </div>
          <div className="col-span-3 p-4 bg-yellow-50 rounded-lg">
            <div className="text-yellow-600 font-medium">中性评论</div>
            <div className="text-2xl font-semibold mt-1">
              {sentimentCount["中性"] || 0} (
              {calculatePercentage(sentimentCount["中性"] || 0)}%)
            </div>
          </div>
          <div className="col-span-3 p-4 bg-red-50 rounded-lg">
            <div className="text-red-600 font-medium">负面评论</div>
            <div className="text-2xl font-semibold mt-1">
              {sentimentCount["负面"] || 0} (
              {calculatePercentage(sentimentCount["负面"] || 0)}%)
            </div>
          </div>
        </div>

        {/* 展开时显示的额外内容 */}
        <div
          className={cn(
            "grid grid-cols-2 gap-4 transition-all duration-300 origin-top",
            isExpanded
              ? "opacity-100 translate-y-0 max-h-[500px]"
              : "opacity-0 -translate-y-full max-h-0 overflow-hidden"
          )}
        >
          {/* 分类统计 */}
          <div className="p-4 bg-purple-50 rounded-lg">
            <div className="text-purple-600 font-medium mb-2">
              主要分类 (Top 5)
            </div>
            <div className="space-y-2">
              {topCategories.map(([category, count]) => (
                <div
                  key={category}
                  className="flex items-center justify-between text-sm"
                >
                  <span className="font-medium text-gray-700">{category}</span>
                  <span className="text-gray-500">
                    {count} ({calculatePercentage(count)}%)
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* 关键词统计 */}
          <div className="p-4 bg-indigo-50 rounded-lg">
            <div className="text-indigo-600 font-medium mb-2">
              热门关键词 (Top 5)
            </div>
            <div className="space-y-2">
              {topKeywords.slice(0, 5).map(([keyword, count]) => (
                <div
                  key={keyword}
                  className="flex items-center justify-between text-sm"
                >
                  <span className="font-medium text-gray-700">{keyword}</span>
                  <span className="text-gray-500">
                    {count} ({calculatePercentage(count)}%)
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
