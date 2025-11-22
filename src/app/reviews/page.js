// "use client"
// import Link from 'next/link'
// import { useParams } from 'next/navigation'
// import React, { useEffect, useState } from 'react'

// export default function page() {
//     const {productId, reviewId} = useParams()
// const [reviews,setReviews]=useState([])
//     const [val,setVal]=useState("")
//     //get 
//     useEffect(()=>{
//       fetch("/api/reviews",{method:"GET"}).then(res=>res.json()).then(res=>setReviews(res))
//     },[])
//     //data has all reviews
//     //update with a button 
//     console.log(reviews)
//     const handleDelete=(rev)=>{
//         fetch(`/api/reviews/${rev}` ,{
//             method:"DELETE"
//         }).then(res=>res.json())
//         .then(data=>setReviews(data))
//     }
//    const handlePost=()=>{
//     fetch ('/api/reviews' ,{
//         method:"POST",
//          body:JSON.stringify({text:val})
//     }).then(res=>res.json()).then(data=>setReviews(data))

//    }
//     if(reviews.length==0) return <div>reviews not loaded</div>


//   return (
//     <>
//     {/* <h1>Review of product id = {productId} </h1> */}
//     {/* <div>Review id = {reviewId} for productId = {productId}</div> */}

//     {/* <h3>reviews array length = {data.length}</h3> */}

//       <div>
//            <input value={val} onChange={(e)=>setVal(e.target.value)}></input>
//            <button onClick={handlePost}>Add </button>
//             {Array.isArray(reviews) &&reviews.map(m=>{
//               return <div>
//               <h4 key={m.id}>
//               {m.text}
//                 <Link href={`/reviews/${m.id}`}>
//                 <button > show more</button>
//                 </Link>
                
//                 <button  onClick={()=>handleDelete(m.id)}> delete</button>
               
//             </h4>
//           <br></br>
//           </div>})}
//         </div>
//     </>
    
//   )
// }

"use client"
import Link from 'next/link'
import { useParams } from 'next/navigation'
import React, { useEffect, useState } from 'react'

export default function ReviewsPage() {
    const { productId, reviewId } = useParams()
    const [reviews, setReviews] = useState([])
    const [val, setVal] = useState("")
    
    // States for update functionality
    const [editingReview, setEditingReview] = useState(null)
    const [editText, setEditText] = useState("")
    const [isModalOpen, setIsModalOpen] = useState(false)

    // Fetch reviews
    useEffect(() => {
        fetch("/api/reviews", { method: "GET" })
            .then(res => res.json())
            .then(res => setReviews(res))
    }, [])

    // Open edit modal
    const handleEdit = (review) => {
        setEditingReview(review)
        setEditText(review.text)
        setIsModalOpen(true)
    }

    // Close modal
    const handleCloseModal = () => {
        setIsModalOpen(false)
        setEditingReview(null)
        setEditText("")
    }

    // Handle update submission
    const handleUpdate = async () => {
        if (!editingReview || !editText.trim()) return

        try {
            const response = await fetch(`/api/reviews/${editingReview.id}`, {
                method: "PUT",
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ text: editText })
            })

            if (!response.ok) {
                throw new Error('Failed to update review')
            }

            const updatedReview = await response.json()
            
            // Update the reviews list with the modified review
            setReviews(prevReviews => 
                prevReviews.map(review => 
                    review.id === editingReview.id 
                        ? { ...review, text: editText }
                        : review
                )
            )
            
            handleCloseModal()
        } catch (error) {
            console.error('Error updating review:', error)
        }
    }

    const handleDelete = (rev) => {
        fetch(`/api/reviews/${rev}`, {
            method: "DELETE"
        }).then(res => res.json())
        .then(data => setReviews(data))
    }

    const handlePost = () => {
        fetch('/api/reviews', {
            method: "POST",
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ text: val })
        }).then(res => res.json()).then(data => setReviews(data))
    }

    if (reviews.length === 0) return <div>reviews not loaded</div>

    return (
        <>
            <div>
                <input value={val} onChange={(e) => setVal(e.target.value)} />
                <button onClick={handlePost}>Add</button>
                
                {Array.isArray(reviews) && reviews.map(m => {
                    return (
                        <div key={m.id}>
                            <h4>
                                {m.text}
                                <Link href={`/reviews/${m.id}`}>
                                    <button>show more</button>
                                </Link>
                                <button onClick={() => handleEdit(m)}>edit</button>
                                <button onClick={() => handleDelete(m.id)}>delete</button>
                            </h4>
                            <br />
                        </div>
                    )
                })}
            </div>

            {/* Edit Modal */}
            {isModalOpen && (
                <div style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: 'rgba(0,0,0,0.5)',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    zIndex: 1000
                }}>
                    <div style={{
                        backgroundColor: 'white',
                        padding: '2rem',
                        borderRadius: '8px',
                        minWidth: '400px'
                    }}>
                        <h3>Edit Review</h3>
                        <textarea 
                            value={editText}
                            onChange={(e) => setEditText(e.target.value)}
                            style={{
                                width: '100%',
                                minHeight: '100px',
                                margin: '1rem 0'
                            }}
                        />
                        <div>
                            <button onClick={handleUpdate}>Update</button>
                            <button onClick={handleCloseModal}>Cancel</button>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}