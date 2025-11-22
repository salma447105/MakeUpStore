import { reviews } from "../../../../../data/reviews";

export async function GET(req){
     return new Response(JSON.stringify(reviews))
}

export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const reviewId = parseInt(id);
    const updateData = await request.json();

    // // Read current data from file
    // const filePath = getDataFilePath();
    // const fileData = await fs.readFile(filePath, 'utf8');
    // const reviews = JSON.parse(fileData);

    // Find the review to update
    const index = reviews.findIndex(rev => rev.id === reviewId);
    if (index === -1) {
      return new Response(JSON.stringify({ error: 'Review not found' }), {
        status: 404,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    // Update the review
    reviews[index] = { ...reviews[index], ...updateData };

    // // Write updated data back to file
    // await fs.writeFile(filePath, JSON.stringify(reviews, null, 2));

    // Return the updated review
    return new Response(JSON.stringify(reviews[index]), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });

  } catch (error) {
    console.error('Error updating review:', error);
    return new Response(JSON.stringify({ error: 'Internal Server Error' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}

export async function POST(req){
    const newReview=await req.json()
    reviews.push({...newReview,id:reviews.length+1})
    return new Response(JSON.stringify(reviews),{status:200})
}

export async function DELETE(request, { params }) {
  const { id } = await params;
  const index = reviews.findIndex(rev => rev.id === parseInt(id));
  
  if (index === -1) {
    return new Response(
      { error: "Invalid, Review not found" },
      { status: 404 }
    );
  }
  const deletedReview = reviews.splice(index, 1)[0];
  return new Response(JSON.stringify(reviews));
}

