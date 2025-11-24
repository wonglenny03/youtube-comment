export interface YouTubeComment {
  id: string
  originalText: string
  translatedText: string
  sentiment: "正面" | "负面" | "中性"
  category: string
  keywords: string[]
  author: string
  likeCount: number
  publishedAt: string
}

export interface CommentAnalysisData {
  comments: YouTubeComment[]
  total: number
}
