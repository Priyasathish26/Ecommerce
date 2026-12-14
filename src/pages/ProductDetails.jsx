import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
import Loading from "../components/Loading";

const API_URL = "https://fakestoreapi.com";

function ProductDetails() {
  const { id } = useParams(); // reads :id from the URL /product/:id
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [added, setAdded] = useState(false);

  // Fetch the single product whenever the id in the URL changes
  useEffect(() => {
    let ignore = false;

    async function loadProduct() {
      setLoading(true);
      setError("");
      setProduct(null);

      try {
        const response = await fetch(`${API_URL}/products/${id}`);
        if (!response.ok) {
          throw new Error(`Server responded with status ${response.status}`);
        }

        // The API sends an empty reply for ids that do not exist
        const text = await response.text();
        const data = text ? JSON.parse(text) : null;

        if (!ignore) {
          if (data && data.id) {
            setProduct(data);
          } else {
            setError("We couldn't find this product.");
          }
        }
      } catch (err) {
        if (!ignore) {
          setError(
            "We couldn't load this product. Check your internet connection and try again."
          );
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadProduct();
    return () => {
      ignore = true;
    };
  }, [id]);

  const handleAddToCart = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  const backLink = (
    <Link to={{ pathname: "/", hash: "#products" }} className="btn btn-outline">
      ← Back to Products
    </Link>
  );

  if (loading) {
    return (
      <div className="container section">
        <Loading message="Loading product..." />
      </div>
    );
  }

  if (error) {
    return (
      <div className="container section">
        <div className="message-box message-box--error" role="alert">
          <p>{error}</p>
          {backLink}
        </div>
      </div>
    );
  }

  return (
    <div className="container section">
      <div className="details">
        <div className="details__image">
          <img src={product.image} alt={product.title} />
        </div>

        <div className="details__info">
          <span className="product-card__category">{product.category}</span>
          <h1 className="details__title">{product.title}</h1>

          <div className="rating">
            <span className="rating__star" aria-hidden="true">★</span>
            <span className="rating__value">{product.rating.rate}</span>
            <span className="rating__count">({product.rating.count} reviews)</span>
          </div>

          <p className="details__price">${product.price.toFixed(2)}</p>
          <p className="details__description">{product.description}</p>

          <div className="details__actions">
            <button
              type="button"
              className={added ? "btn btn-primary btn-added" : "btn btn-primary"}
              onClick={handleAddToCart}
            >
              {added ? "Added ✓" : "Add to Cart"}
            </button>
            {backLink}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
