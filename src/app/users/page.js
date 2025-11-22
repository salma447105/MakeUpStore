import React from 'react'

export default async function Page() {
  
  const getData = async () => {
    const resp = await fetch("https://68dd195b7cd1948060ac6635.mockapi.io/api/v1/users", {
      cache: "no-store"
    })
    const datajs = await resp.json()
    return datajs;
  } 
  
  const users = await getData();
  console.log(users)
  
  return (
    <>
    <div>
      <h1>
          Public Users
      </h1>
      </div>
    </>
    
  )
}