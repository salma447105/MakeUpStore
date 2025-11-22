"use client"
import { useParams } from 'next/navigation';
import React, { useEffect, useState } from 'react';

const Page = () => {
    const {reviewId}=useParams();
    const [myData,setMyData]=useState(null);
    useEffect(()=>{
        fetch(`/api/reviews/${reviewId}`).then (res=>res.json()).then(data=>setMyData(data))
    },[])
    if(!myData)
        return <div>Loading....</div>
    return (
        <div>
            <h1>Detaiiiils of {myData.text} </h1>
        </div>
    );
}

export default Page;
