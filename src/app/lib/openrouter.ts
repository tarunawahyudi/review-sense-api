import {OpenRouter} from "@openrouter/sdk"
import config from "@core/config"
import {AppException} from "@core/exception/app.exception"

export function createOpenRouterClient() {
  if (!config.services.openrouter.apiKey) {
    throw new AppException("REVIEW-007")
  }

  return new OpenRouter({
    apiKey: config.services.openrouter.apiKey,
    httpReferer: config.app.baseUrl,
    appTitle: config.app.name,
  })
}
