import "../App.css"
export default function ProductCard ()
{
    const product = {
        name :"ceramic Mug",
        price:12,
        imageUrl:"/mug.jpeg"
    };
    return(
     <article className="product-card">
     <img className="product-card--img" src={product.imageUrl} alt={product.name} />
     <h3 className="product-card--title">{product.name}</h3>
       <p className="product-card--price">{product.price} USD</p> 
     </article>
    );
}