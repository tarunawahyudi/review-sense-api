import {injectable} from "tsyringe"
import config from "@core/config"
import {createOpenRouterClient} from "@lib/openrouter"
import {AppException} from "@core/exception/app.exception"
import {logger} from "@shared/util/logger.util"

@injectable()
export class OpenRouterReviewService {
  async generateAnalysis(systemPrompt: string, userPrompt: string): Promise<string> {
    try {
      const client = createOpenRouterClient()
      const response = await client.chat.send({
        chatRequest: {
          model: config.services.openrouter.model,
          stream: false,
          temperature: 0.2,
          responseFormat: {
            type: "json_object",
          },
          messages: [
            {
              role: "system",
              content: systemPrompt,
            },
            {
              role: "user",
              content: userPrompt,
            },
          ],
        },
      })

      const content = response.choices[0]?.message.content

      if (!content || typeof content !== "string") {
        throw new AppException("REVIEW-006")
      }

      return content
    } catch (error) {
      if (error instanceof AppException) {
        throw error
      }

      logger.error(`OpenRouter review analysis failed: ${error instanceof Error ? error.message : String(error)}`)
      throw new AppException("REVIEW-005")
    }
  }
}
