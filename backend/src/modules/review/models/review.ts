import { model } from "@medusajs/framework/utils"

const Review = model.define("review", {
  id: model.id().primaryKey(),
  rating: model.number(),
  comment: model.text().nullable(),
  customer_name: model.text().nullable(),
})

export default Review
