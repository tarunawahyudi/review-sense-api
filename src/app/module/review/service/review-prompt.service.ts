import {readFileSync} from "fs"
import config from "@core/config"
import type {AnalyzeReviewRequestDto} from "@module/review/dto/analyze-review.request.dto"

export class ReviewPromptService {
  buildSystemPrompt(): string {
    return this.readPromptTemplate(config.resources.prompts.review.system)
  }

  buildUserPrompt(request: Required<AnalyzeReviewRequestDto>): string {
    const reviews = request.reviews
      .map((review, index) => `${index + 1}. ${review}`)
      .join("\n")

    return this.readPromptTemplate(config.resources.prompts.review.user)
      .replaceAll("{{businessName}}", request.businessName)
      .replaceAll("{{businessType}}", request.businessType)
      .replaceAll("{{analysisGoal}}", request.analysisGoal)
      .replaceAll("{{reviews}}", reviews)
  }

  private readPromptTemplate(filePath: string): string {
    return readFileSync(filePath, "utf-8").trim()
  }
}
