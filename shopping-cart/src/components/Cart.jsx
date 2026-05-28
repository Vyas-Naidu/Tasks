import CartItem from "./CartItem";
import "../styles/cart.css";

function Cart({ cartItems, setCartItems }) {

  const totalQuantity = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="cart">

      <h2>Cart</h2>

      {cartItems.length === 0 ? (
       <p className="empty-cart">
  Cart is empty
</p>
      ) : (
        cartItems.map((item) => (
          <CartItem
            key={item.id}
            item={item}
            cartItems={cartItems}
            setCartItems={setCartItems}
          />
        ))
      )}

      <hr />

      <h3>Total Quantity: {totalQuantity}</h3>

      <h3>Total Price: ₹{totalPrice}</h3>

    </div>
  );
}

export default Cart;