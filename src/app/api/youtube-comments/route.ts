import { NextResponse } from "next/server"
import { google } from "googleapis"
import OpenAI from "openai"
import { z } from "zod"

const youtube = google.youtube("v3")
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

const requestSchema = z.object({
  videoUrl: z.string().url(),
})

type CommentAnalysis = {
  sentiment: "正面" | "负面" | "中性"
  category: string
  keywords: string[]
}

async function analyzeComment(comment: string): Promise<CommentAnalysis> {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content:
            '你是一个评论分析助手。请分析以下评论的情感倾向、内容类别和关键词。必须返回以下格式的JSON：{"sentiment": "正面"|"负面"|"中性", "category": "分类名称", "keywords": ["关键词1", "关键词2"]}',
        },
        {
          role: "user",
          content: comment,
        },
      ],
      temperature: 0.7,
      max_tokens: 500,
    })

    const content = response.choices[0].message.content || ""
    try {
      return JSON.parse(content)
    } catch (e) {
      console.error("Invalid JSON from OpenAI:", content)
      // 提供默认值
      return {
        sentiment: "中性",
        category: "未分类",
        keywords: ["无关键词"],
      }
    }
  } catch (error) {
    console.error("Error analyzing comment:", error)
    return {
      sentiment: "中性",
      category: "未分类",
      keywords: ["无关键词"],
    }
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { videoUrl } = requestSchema.parse(body)

    // 从URL中提取视频ID
    const videoId = new URL(videoUrl).searchParams.get("v")
    if (!videoId) {
      return NextResponse.json(
        { error: "无效的YouTube视频链接" },
        { status: 400 }
      )
    }

    try {
      // 获取评论
      const comments = await youtube.commentThreads.list({
        key: process.env.YOUTUBE_API_KEY,
        part: ["snippet"],
        videoId,
        maxResults: 300,
      })

      if (!comments.data.items?.length) {
        return NextResponse.json(
          { error: "未找到评论或评论功能已禁用" },
          { status: 400 }
        )
      }

      // 处理评论数据
      const processedComments = await Promise.all(
        comments.data.items.map(async (item) => {
          const originalText =
            item.snippet?.topLevelComment?.snippet?.textDisplay || ""

          try {
            // 翻译评论
            const translation = await openai.chat.completions.create({
              model: "gpt-3.5-turbo",
              messages: [
                {
                  role: "system",
                  content: "你是一个翻译助手。请将以下内容翻译成中文：",
                },
                {
                  role: "user",
                  content: originalText,
                },
              ],
              temperature: 0.3,
              max_tokens: 500,
            })

            const translatedText =
              translation.choices[0].message.content || originalText
            const analysis = await analyzeComment(translatedText)

            return {
              id: item.id,
              originalText,
              translatedText,
              ...analysis,
              author: item.snippet?.topLevelComment?.snippet?.authorDisplayName,
              likeCount: item.snippet?.topLevelComment?.snippet?.likeCount,
              publishedAt: item.snippet?.topLevelComment?.snippet?.publishedAt,
            }
          } catch (error) {
            console.error("Error processing comment:", error)
            return {
              id: item.id,
              originalText,
              translatedText: originalText,
              sentiment: "中性",
              category: "未分类",
              keywords: ["无关键词"],
              author: item.snippet?.topLevelComment?.snippet?.authorDisplayName,
              likeCount: item.snippet?.topLevelComment?.snippet?.likeCount,
              publishedAt: item.snippet?.topLevelComment?.snippet?.publishedAt,
            }
          }
        })
      )

      return NextResponse.json({
        comments: processedComments,
        total: processedComments.length,
      })
    } catch (error: any) {
      // 处理特定的 YouTube API 错误
      if (error.message.includes("disabled comments")) {
        return NextResponse.json(
          { error: "该视频已禁用评论功能" },
          { status: 400 }
        )
      }
      if (error.message.includes("quota")) {
        return NextResponse.json(
          { error: "API 配额已用完，请稍后再试" },
          { status: 429 }
        )
      }
      throw error // 重新抛出其他错误
    }
  } catch (error) {
    console.error("Error:", error)
    return NextResponse.json(
      { error: "处理请求时发生错误，请确保视频链接正确且评论功能已启用" },
      { status: 500 }
    )
  }
}
