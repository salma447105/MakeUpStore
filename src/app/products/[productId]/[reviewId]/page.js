"use client"
import { useParams } from 'next/navigation'
import React from 'react'

export default function page() {
    const {productId, reviewId} = useParams()
    console.log(useParams())
  return (
    <div>Review id = {reviewId} for productId = {productId}</div>
  )
}
