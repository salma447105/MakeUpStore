
import Link from 'next/link';
import ProductCard from '../componets/productCard'
import page from './[productId]/page';
export default async function pageProds() {

  async function getData() {
    try {
      // Correct the URL: use query parameter instead of path
      const resp = await fetch("http://makeup-api.herokuapp.com/api/v1/products.json?brand=maybelline", {
        next: { revalidate: 10 }
      });

      // Check if the response is successful
      if (!resp.ok) {
        // Handle HTTP errors (e.g., 404, 500) based on status code
        throw new Error(`Failed to fetch products: ${resp.status} ${resp.statusText}`);
      }

      const datajs = await resp.json();
      console.log(datajs.length)
      return datajs;
    } catch (error) {
      // Handle network errors or JSON parsing errors
      console.error('Fetch error:', error);
      // Return an empty array to prevent the .map() function from breaking
      return [];
    }
}
 
const data = await getData(); //
const cleanData = await data.filter(product => product !== null && product !== undefined);

//  const getData = async() => {
//   await fetch("http://makeup-api.herokuapp.com/api/v1/products.json").then((res)=>{return res;})
//  }

  return (
     <div>
      <h1>Maybelline Products</h1>
      <div style={{ display: 'flex',justifyContent: "space-around", flexWrap: 'wrap', gap: '20px' }}>
        {/* onClick={()=>{
                <page id= {product.id} product={product}/>}} */}
        {cleanData?.map((product) => (
          <Link key={product.id} href={`/products/${product.id}`}> 

            <ProductCard key={product.id} product={product}>
            </ProductCard>
          </Link>
        ))}
      </div>
    </div>
  )
}
