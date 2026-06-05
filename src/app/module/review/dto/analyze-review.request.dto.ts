import {t} from "elysia"

export interface AnalyzeReviewRequestDto {
  businessName: string
  businessType: string
  reviews: string[]
  analysisGoal?: string
}

export const analyzeReviewRequestSchema = t.Object({
  businessName: t.String({minLength: 1}),
  businessType: t.String({minLength: 1}),
  reviews: t.Array(
    t.String({minLength: 1, maxLength: 1000}),
    {
      minItems: 1,
      maxItems: 20,
    },
  ),
  analysisGoal: t.Optional(t.String()),
})
