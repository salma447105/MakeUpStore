"use client"
import Image from 'next/image';
import { useParams } from 'next/navigation';
import { useEffect } from 'react';
// import { notFound } from 'next/navigation'

export default async function page() {
    const {productId} = useParams()
    let product;
    
    useEffect(()=> {
      async function getData() {
      try {
        console.log("try get")
        const resp = await fetch(`http://makeup-api.herokuapp.com/api/v1/products/${productId}`);
        console.log(resp)
        // Check if the response is successful
        if (!resp.ok) {
          // Handle HTTP errors (e.g., 404, 500) based on status code
          throw new Error(`Failed to fetch products: ${resp.status} ${resp.statusText}`);
        }

        const datajs = await resp.json();
        console.log("datajs = ",datajs)
        return datajs;
      } catch (error) {

        // Handle network errors or JSON parsing errors
        console.error('Fetch error:', error);
        // Return an empty array to prevent the .map() function from breaking
        return [];
      }
    }
      product = getData();

  })
  // product is not found
  if (!product) {
    return "not found"; 
  }

  
  const imageUrl = product?.image_link || ".../public/file.svg";
  const productPrice = product?.price || "Price";
  const productName = product?.name || "Unnamed Product";

  return (
    <div>
      <h1>{productName}</h1>
      <p>Price: ${productPrice}</p>
      <div>
        <Image src={imageUrl} width={200} height={300}></Image>
      </div>
      
    </div>
  );
}
