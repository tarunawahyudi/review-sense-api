import type {AnalyzeReviewRequestDto} from "@module/review/dto/analyze-review.request.dto"
import type {AnalyzeReviewResponseDto} from "@module/review/dto/analyze-review.response.dto"

export interface ReviewService {
  analyze(request: AnalyzeReviewRequestDto): Promise<AnalyzeReviewResponseDto>
}
