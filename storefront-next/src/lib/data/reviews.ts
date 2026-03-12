import { sdk } from "@lib/config"

export const listReviews = async (productId: string) => {
  return sdk.client.fetch<{ reviews: any[] }>(
    `/store/products/${productId}/reviews`,
    {
      method: "GET",
      cache: "no-store",
    }
  )
}

export const createReview = async (productId: string, data: { rating: number; comment?: string; customer_name?: string }) => {
  return sdk.client.fetch<{ review: any }>(
    `/store/products/${productId}/reviews`,
    {
      method: "POST",
      body: data,
    }
  )
}
