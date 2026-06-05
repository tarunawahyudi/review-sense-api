export interface AnalyzeReviewAiResultDto {
  overallSentiment: string
  summary: string
  topStrengths: string[]
  topComplaints: string[]
  recommendedActions: string[]
  priorityAction: string
}

export interface AnalyzeReviewResponseDto extends AnalyzeReviewAiResultDto {
  businessName: string
  businessType: string
  analysisGoal: string
  model: string
}
