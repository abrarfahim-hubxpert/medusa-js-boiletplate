import { ExecArgs } from "@medusajs/framework/types";
import { ContainerRegistrationKeys } from "@medusajs/framework/utils";
import { createReviewWorkflow } from "../workflows/create-review";

export default async function seedReviews({ container }: ExecArgs) {
  const logger = container.resolve(ContainerRegistrationKeys.LOGGER);
  const query = container.resolve(ContainerRegistrationKeys.QUERY);

  logger.info("Seeding demo reviews...");
  const { data: products } = await query.graph({
    entity: "product",
    fields: ["id", "title"],
  });

  for (const product of products) {
    logger.info(`Seeding review for ${product.title}...`);
    await createReviewWorkflow(container).run({
      input: {
        product_id: product.id,
        rating: Math.floor(Math.random() * 2) + 4, // 4 or 5
        comment: `Great ${product.title}! Really happy with the quality.`,
        customer_name: "Demo Customer",
      },
    });
  }
  logger.info("Finished seeding demo reviews.");
}
