import { defineMiddlewares } from "@medusajs/framework/http"
import { reviewsMiddlewares } from "./store/products/[id]/reviews/middlewares"

export default defineMiddlewares({
  routes: [
    ...reviewsMiddlewares,
  ],
})
