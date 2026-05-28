function CartItem({ item, cartItems, setCartItems }) {

  const incrementQuantity = () => {

    const updatedCart = cartItems.map((cartItem) =>
      cartItem.id === item.id
        ? {
            ...cartItem,
            quantity: cartItem.quantity + 1
          }
        : cartItem
    );

    setCartItems(updatedCart);
  };

  const decrementQuantity = () => {

    const updatedCart = cartItems
      .map((cartItem) =>
        cartItem.id === item.id
          ? {
              ...cartItem,
              quantity: cartItem.quantity - 1
            }
          : cartItem
      )
      .filter((cartItem) => cartItem.quantity > 0);

    setCartItems(updatedCart);
  };

  const removeItem = () => {

    const filteredCart = cartItems.filter(
      (cartItem) => cartItem.id !== item.id
    );

    setCartItems(filteredCart);
  };

  return (
    <div className="cart-item">

      <h4>{item.title}</h4>

      <p>₹{item.price}</p>

      <div>

        <button onClick={decrementQuantity}>
          -
        </button>

        <span>{item.quantity}</span>

        <button onClick={incrementQuantity}>
          +
        </button>

      </div>

      <button onClick={removeItem}>
        Remove
      </button>

    </div>
  );
}

export default CartItem;