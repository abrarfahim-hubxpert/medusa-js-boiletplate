import { createStep, StepResponse } from "@medusajs/framework/workflows-sdk"
import { REVIEW_MODULE } from "../../modules/review"

type CreateReviewInput = {
  rating: number
  comment?: string
  customer_name?: string
}

export const createReviewStep = createStep(
  "create-review",
  async (input: CreateReviewInput, { container }) => {
    const reviewModule = container.resolve(REVIEW_MODULE)
    const review = await reviewModule.createReviews(input)
    return new StepResponse(review, review.id)
  },
  async (id: string, { container }) => {
    const reviewModule = container.resolve(REVIEW_MODULE)
    await reviewModule.deleteReviews(id)
  }
)
