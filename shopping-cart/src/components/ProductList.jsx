import ProductCard from "./ProductCard";
import "../styles/product.css";

function ProductList({ products, cartItems, setCartItems }) {
  return (
    <div className="product-list">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          cartItems={cartItems}
          setCartItems={setCartItems}
        />
      ))}
    </div>
  );
}

export default ProductList;