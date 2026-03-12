"use client"

import React, { useEffect, useState } from "react"
import { listReviews } from "@lib/data/reviews"
import ReviewForm from "./review-form"
import { Text, Heading, Button } from "@medusajs/ui"
import { Star } from "@medusajs/icons"

type Review = {
  id: string
  rating: number
  comment: string
  customer_name: string
  created_at: string
}

const ProductReviews = ({ productId }: { productId: string }) => {
  const [reviews, setReviews] = useState<Review[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)

  const fetchReviews = async () => {
    setLoading(true)
    try {
      const { reviews } = await listReviews(productId)
      setReviews(reviews)
    } catch (error) {
      console.error("Failed to fetch reviews:", error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchReviews()
  }, [productId])

  const averageRating =
    reviews.length > 0
      ? reviews.reduce((acc, curr) => acc + curr.rating, 0) / reviews.length
      : 0

  return (
    <div className="flex flex-col gap-y-8 w-full">
      <div className="flex flex-col small:flex-row small:items-center justify-between gap-4">
        <div className="flex flex-col gap-y-2">
          <Heading level="h2" className="text-3xl-semi">
            Customer Reviews
          </Heading>
          <div className="flex items-center gap-x-2">
            <div className="flex items-center text-yellow-500">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={i < Math.round(averageRating) ? "fill-current" : ""}
                />
              ))}
            </div>
            <Text className="text-ui-fg-subtle">
              {averageRating.toFixed(1)} based on {reviews.length} reviews
            </Text>
          </div>
        </div>
        <Button
          variant="secondary"
          onClick={() => setShowForm(!showForm)}
          className="w-full small:w-auto"
        >
          {showForm ? "Cancel" : "Write a review"}
        </Button>
      </div>

      {showForm && (
        <div className="bg-ui-bg-subtle p-6 rounded-lg border border-ui-border-base">
          <ReviewForm
            productId={productId}
            onSuccess={() => {
              setShowForm(false)
              fetchReviews()
            }}
          />
        </div>
      )}

      <div className="flex flex-col gap-y-6">
        {loading ? (
          <div className="flex flex-col gap-y-4">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="h-24 w-full bg-ui-bg-subtle animate-pulse rounded-md"
              />
            ))}
          </div>
        ) : reviews.length > 0 ? (
          reviews.map((review) => (
            <div
              key={review.id}
              className="flex flex-col gap-y-2 pb-6 border-b border-ui-border-base last:border-0"
            >
              <div className="flex items-center justify-between">
                <Text className="text-base-semi">
                  {review.customer_name || "Anonymous"}
                </Text>
                <Text className="text-small-regular text-ui-fg-subtle">
                  {new Date(review.created_at).toLocaleDateString()}
                </Text>
              </div>
              <div className="flex items-center text-yellow-500">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={i < review.rating ? "fill-current" : ""}
                  />
                ))}
              </div>
              <Text className="text-ui-fg-base italic">"{review.comment}"</Text>
            </div>
          ))
        ) : (
          <Text className="text-ui-fg-subtle text-center py-8">
            No reviews yet. Be the first to review this product!
          </Text>
        )}
      </div>
    </div>
  )
}

export default ProductReviews
