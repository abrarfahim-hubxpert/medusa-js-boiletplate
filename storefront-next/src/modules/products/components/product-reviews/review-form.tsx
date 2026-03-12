"use client"

import React, { useState } from "react"
import { createReview } from "@lib/data/reviews"
import { Button, Input, Text, Label } from "@medusajs/ui"
import { Star } from "@medusajs/icons"

const ReviewForm = ({
  productId,
  onSuccess,
}: {
  productId: string
  onSuccess: () => void
}) => {
  const [rating, setRating] = useState(5)
  const [comment, setComment] = useState("")
  const [name, setName] = useState("")
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    setError(null)

    try {
      await createReview(productId, {
        rating,
        comment,
        customer_name: name,
      })
      onSuccess()
    } catch (err) {
      setError("Failed to submit review. Please try again.")
      console.error(err)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-y-4 max-w-lg">
      <div className="flex flex-col gap-y-2">
        <Label>Rating</Label>
        <div className="flex items-center gap-x-1">
          {[1, 2, 3, 4, 5].map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setRating(s)}
              className={`text-yellow-500 hover:scale-110 transition-transform ${
                s <= rating ? "fill-current" : ""
              }`}
            >
              <Star className={s <= rating ? "fill-current" : ""} />
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-y-2">
        <Label htmlFor="name">Your Name</Label>
        <Input
          id="name"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </div>

      <div className="flex flex-col gap-y-2">
        <Label htmlFor="comment">Comment</Label>
        <textarea
          id="comment"
          rows={4}
          className="flex w-full rounded-md border border-ui-border-base bg-ui-bg-field px-3 py-2 text-ui-fg-base placeholder:text-ui-fg-muted focus:outline-none focus:ring-2 focus:ring-ui-bg-interactive focus:border-transparent transition-all"
          placeholder="Share your thoughts about the product..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          required
        />
      </div>

      {error && <Text className="text-ui-fg-error">{error}</Text>}

      <Button type="submit" isLoading={submitting} className="w-full">
        Submit Review
      </Button>
    </form>
  )
}

export default ReviewForm
