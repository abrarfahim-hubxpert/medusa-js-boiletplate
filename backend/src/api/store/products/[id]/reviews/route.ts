import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { createReviewWorkflow } from "../../../../../workflows/create-review"
import { CreateReviewSchemaType } from "./middlewares"

export async function POST(
  req: MedusaRequest<CreateReviewSchemaType>,
  res: MedusaResponse
) {
  const { id } = req.params
  const { rating, comment, customer_name } = req.validatedBody
  const customer_id = (req as any).auth_context?.actor_id

  const { result } = await createReviewWorkflow(req.scope).run({
    input: {
      product_id: id,
      rating,
      comment,
      customer_name: customer_name || "Guest",
    },
  })

  res.json({ review: result })
}

export async function GET(req: MedusaRequest, res: MedusaResponse) {
  const { id } = req.params
  const query = req.scope.resolve("query")

  const { data: products } = await query.graph({
    entity: "product",
    fields: ["id", "reviews.*"],
    filters: {
      id,
    },
  })

  const reviews = products[0]?.reviews || []

  res.json({ reviews })
}
