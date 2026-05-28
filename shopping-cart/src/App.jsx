import { useState } from "react";

import products from "./data/products";

import ProductList from "./components/ProductList";
import Cart from "./components/Cart";

import "./styles/app.css";

function App() {
  const [cartItems, setCartItems] = useState([]);

  return (
    <div className="app">

      <h1>Dynamic Shopping Cart</h1>

      <ProductList
        products={products}
        cartItems={cartItems}
        setCartItems={setCartItems}
      />

      <Cart
        cartItems={cartItems}
        setCartItems={setCartItems}
      />

    </div>
  );
}

export default App;