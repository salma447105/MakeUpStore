import { reviews } from '../../../../data/reviews';
// import { promises as fs } from 'fs';
// import path from 'path';

// // get the path to data file
// const getDataFilePath = () => {
//   return path.join(process.cwd(), 'data', 'reviews.js');
// };

export async function GET(req){
     return new Response(JSON.stringify(reviews))
}

