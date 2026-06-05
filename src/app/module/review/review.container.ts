import {container} from "tsyringe"
import {ReviewControllerImpl} from "@module/review/controller/review.controller.impl"
import type {ReviewService} from "@module/review/service/review.service"
import {ReviewServiceImpl} from "@module/review/service/review.service.impl"
import {ReviewPromptService} from "@module/review/service/review-prompt.service"
import {OpenRouterReviewService} from "@module/review/service/openrouter-review.service"

export async function registerReviewModule() {
  container.registerSingleton(ReviewPromptService)
  container.registerSingleton(OpenRouterReviewService)
  container.register<ReviewService>("ReviewService", {useClass: ReviewServiceImpl})
  container.register("ReviewController", {useClass: ReviewControllerImpl})
}
