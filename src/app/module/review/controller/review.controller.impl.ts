import {Context} from "elysia"
import {inject, injectable} from "tsyringe"
import type {ReviewController} from "@module/review/controller/review.controller"
import type {ReviewService} from "@module/review/service/review.service"
import type {AnalyzeReviewRequestDto} from "@module/review/dto/analyze-review.request.dto"
import {successResponse} from "@shared/util/response.util"

@injectable()
export class ReviewControllerImpl implements ReviewController {
  constructor(@inject("ReviewService") private readonly reviewService: ReviewService) {}

  async analyze(ctx: Context) {
    const result = await this.reviewService.analyze(ctx.body as AnalyzeReviewRequestDto)
    return successResponse(ctx, result, "Reviews analyzed successfully", 200)
  }
}
