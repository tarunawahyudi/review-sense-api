import {inject, injectable} from "tsyringe"
import config from "@core/config"
import type {AnalyzeReviewRequestDto} from "@module/review/dto/analyze-review.request.dto"
import type {AnalyzeReviewAiResultDto, AnalyzeReviewResponseDto} from "@module/review/dto/analyze-review.response.dto"
import type {ReviewService} from "@module/review/service/review.service"
import {ReviewPromptService} from "@module/review/service/review-prompt.service"
import {OpenRouterReviewService} from "@module/review/service/openrouter-review.service"
import {AppException} from "@core/exception/app.exception"
import {logger} from "@shared/util/logger.util"

const DEFAULT_ANALYSIS_GOAL = "Improve customer experience"

@injectable()
export class ReviewServiceImpl implements ReviewService {
  constructor(
    @inject(ReviewPromptService) private readonly reviewPromptService: ReviewPromptService,
    @inject(OpenRouterReviewService) private readonly openRouterReviewService: OpenRouterReviewService,
  ) {}

  async analyze(request: AnalyzeReviewRequestDto): Promise<AnalyzeReviewResponseDto> {
    const normalizedRequest = this.normalizeRequest(request)
    const systemPrompt = this.reviewPromptService.buildSystemPrompt()
    const userPrompt = this.reviewPromptService.buildUserPrompt(normalizedRequest)
    const rawContent = await this.openRouterReviewService.generateAnalysis(systemPrompt, userPrompt)
    const aiResult = this.parseAiResult(rawContent)

    return {
      businessName: normalizedRequest.businessName,
      businessType: normalizedRequest.businessType,
      analysisGoal: normalizedRequest.analysisGoal,
      overallSentiment: aiResult.overallSentiment,
      summary: aiResult.summary,
      topStrengths: aiResult.topStrengths,
      topComplaints: aiResult.topComplaints,
      recommendedActions: aiResult.recommendedActions,
      priorityAction: aiResult.priorityAction,
      model: config.services.openrouter.model,
    }
  }

  private normalizeRequest(request: AnalyzeReviewRequestDto): Required<AnalyzeReviewRequestDto> {
    const businessName = request.businessName?.trim()
    const businessType = request.businessType?.trim()
    const reviews = request.reviews?.map(review => review.trim()).filter(Boolean) ?? []
    const analysisGoal = request.analysisGoal?.trim() || DEFAULT_ANALYSIS_GOAL

    if (!businessName) {
      throw new AppException("REVIEW-001")
    }

    if (!businessType) {
      throw new AppException("REVIEW-002")
    }

    if (!reviews.length) {
      throw new AppException("REVIEW-003")
    }

    if (reviews.length > 20) {
      throw new AppException("REVIEW-004")
    }

    return {
      businessName,
      businessType,
      reviews,
      analysisGoal,
    }
  }

  private parseAiResult(rawContent: string): AnalyzeReviewAiResultDto {
    try {
      const parsed = JSON.parse(rawContent) as AnalyzeReviewAiResultDto

      if (
        typeof parsed.overallSentiment !== "string" ||
        typeof parsed.summary !== "string" ||
        !Array.isArray(parsed.topStrengths) ||
        !Array.isArray(parsed.topComplaints) ||
        !Array.isArray(parsed.recommendedActions) ||
        typeof parsed.priorityAction !== "string"
      ) {
        throw new Error("AI response does not match expected schema")
      }

      return parsed
    } catch {
      logger.error(`Invalid AI review analysis response: ${rawContent}`)
      throw new AppException("REVIEW-006")
    }
  }
}
