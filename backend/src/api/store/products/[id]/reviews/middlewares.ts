import { MiddlewareRoute, validateAndTransformBody, authenticate } from "@medusajs/framework/http"
import { z } from "zod"

export const CreateReviewSchema = z.object({
  rating: z.number().min(1).max(5),
  comment: z.string().optional(),
  customer_name: z.string().optional(),
})

export type CreateReviewSchemaType = z.infer<typeof CreateReviewSchema>

export const reviewsMiddlewares: MiddlewareRoute[] = [
  {
    matcher: "/store/products/:id/reviews",
    method: "POST",
    middlewares: [
      authenticate("customer", ["session", "bearer"], {
        allowUnauthenticated: true,
      }),
      validateAndTransformBody(CreateReviewSchema),
    ],
  },
]
