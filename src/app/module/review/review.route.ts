import {Elysia} from "elysia"
import {container} from "tsyringe"
import {ReviewControllerImpl} from "@module/review/controller/review.controller.impl"
import {analyzeReviewRequestSchema} from "@module/review/dto/analyze-review.request.dto"

export function registerReviewRoutes(app: Elysia) {
  const reviewController = container.resolve(ReviewControllerImpl)

  return app.group("/reviews", (group) =>
    group.post("/analyze", reviewController.analyze.bind(reviewController), {
      body: analyzeReviewRequestSchema,
      detail: {
        tags: ["Reviews"],
        summary: "Analyze customer reviews using Generative AI",
        description: "This endpoint analyzes customer reviews and returns structured business insights such as sentiment summary, strengths, complaints, recommended actions, and priority action.",
      },
    }),
  )
}
