import {
  createWorkflow,
  transform,
  WorkflowResponse,
} from "@medusajs/framework/workflows-sdk"
import { createRemoteLinkStep } from "@medusajs/medusa/core-flows"
import { Modules } from "@medusajs/framework/utils"
import { REVIEW_MODULE } from "../modules/review"
import { createReviewStep } from "./steps/create-review"

type CreateReviewWorkflowInput = {
  product_id: string
  rating: number
  comment?: string
  customer_name?: string
}

export const createReviewWorkflow = createWorkflow(
  "create-review",
  function (input: CreateReviewWorkflowInput) {
    const review = createReviewStep({
      rating: input.rating,
      comment: input.comment,
      customer_name: input.customer_name,
    })

    const linkData = transform({ review, input }, ({ review, input }) => [
      {
        [REVIEW_MODULE]: {
          review_id: review.id,
        },
        [Modules.PRODUCT]: {
          product_id: input.product_id,
        },
      },
    ])

    createRemoteLinkStep(linkData)

    return new WorkflowResponse(review)
  }
)
