import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Cart() {
  const {
    cartItems,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
    totalItems,
    totalPrice,
  } = useCart();

  // Friendly message when the cart has nothing in it
  if (cartItems.length === 0) {
    return (
      <div className="container section">
        <div className="empty-cart">
          <div className="empty-cart__icon" aria-hidden="true">🛒</div>
          <h1>Your cart is empty</h1>
          <p>Looks like you haven't added anything yet. Find something you like!</p>
          <Link to="/" className="btn btn-primary">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container section">
      <h1 className="section__title">Shopping cart</h1>

      <div className="cart">
        <div className="cart__list">
          {cartItems.map((item) => (
            <div className="cart-item" key={item.id}>
              <Link to={`/product/${item.id}`} className="cart-item__image">
                <img src={item.image} alt={item.title} />
              </Link>

              <div className="cart-item__info">
                <Link to={`/product/${item.id}`} className="cart-item__title">
                  {item.title}
                </Link>
                <p className="cart-item__price">${item.price.toFixed(2)} each</p>
              </div>

              <div className="qty">
                <button
                  type="button"
                  className="qty__btn"
                  onClick={() => decreaseQuantity(item.id)}
                  disabled={item.quantity === 1}
                  aria-label={`Decrease quantity of ${item.title}`}
                >
                  −
                </button>
                <span className="qty__value">{item.quantity}</span>
                <button
                  type="button"
                  className="qty__btn"
                  onClick={() => increaseQuantity(item.id)}
                  aria-label={`Increase quantity of ${item.title}`}
                >
                  +
                </button>
              </div>

              <div className="cart-item__right">
                <p className="cart-item__subtotal">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>
                <button
                  type="button"
                  className="link-danger"
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        <aside className="cart__summary">
          <h2>Order summary</h2>
          <div className="summary-row">
            <span>Items</span>
            <span>{totalItems}</span>
          </div>
          <div className="summary-row summary-row--total">
            <span>Grand total</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>
          <Link to="/" className="btn btn-outline btn-block">
            Continue Shopping
          </Link>
          <button
            type="button"
            className="btn btn-danger-outline btn-block"
            onClick={clearCart}
          >
            Clear Cart
          </button>
        </aside>
      </div>
    </div>
  );
}

export default Cart;
