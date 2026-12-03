 import { Footer }  from "./components/Footer/Footer.jsx";
import ProductCard from "./components/ProductCard.jsx";


export default function App()
{
  return(
    <>
   <main> 
    <h1 style={{ textAlign: 'center' }}>Mini Store</h1>
     <ProductCard /> 
   </main>
    <Footer />
   </>
    
  );
}
