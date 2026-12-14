import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

// One product card. The product comes in as a prop from the parent.
function ProductCard({ product }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const rate = product.rating ? product.rating.rate : 0;
  const count = product.rating ? product.rating.count : 0;

  const handleAddToCart = () => {
    addToCart(product);
    setAdded(true);
    // Show "Added" for a short time, then go back to normal
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <article className="product-card">
      <Link to={`/product/${product.id}`} className="product-card__image-wrap">
        <img src={product.image} alt={product.title} loading="lazy" />
      </Link>

      <div className="product-card__body">
        <span className="product-card__category">{product.category}</span>
        <h3 className="product-card__title" title={product.title}>
          {product.title}
        </h3>

        <div className="rating">
          <span className="rating__star" aria-hidden="true">★</span>
          <span className="rating__value">{rate}</span>
          <span className="rating__count">({count} reviews)</span>
        </div>

        <p className="product-card__price">${product.price.toFixed(2)}</p>

        <div className="product-card__actions">
          <Link to={`/product/${product.id}`} className="btn btn-outline">
            View Details
          </Link>
          <button
            type="button"
            className={added ? "btn btn-primary btn-added" : "btn btn-primary"}
            onClick={handleAddToCart}
          >
            {added ? "Added ✓" : "Add to Cart"}
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
