import {Context} from "elysia"

export interface ReviewController {
  analyze(ctx: Context): Promise<any>
}
