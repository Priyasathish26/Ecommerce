import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import SearchBar from "../components/SearchBar";
import CategoryFilter from "../components/CategoryFilter";
import SortFilter from "../components/SortFilter";
import Loading from "../components/Loading";

const API_URL = "https://fakestoreapi.com";

function Home() {
  const { hash } = useLocation();

  // ----- State (the component's memory) -----
  const [products, setProducts] = useState([]); // products shown in the grid
  const [categories, setCategories] = useState([]); // category list for the dropdown
  const [featured, setFeatured] = useState([]); // latest 5 products
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("default");
  const [retryCount, setRetryCount] = useState(0); // changes when user clicks "Try Again"

  // ----- Fetch categories + latest products (runs once, and again on retry) -----
  useEffect(() => {
    let ignore = false;

    async function loadExtras() {
      try {
        const [categoryResponse, featuredResponse] = await Promise.all([
          fetch(`${API_URL}/products/categories`),
          fetch(`${API_URL}/products?limit=5&sort=desc`),
        ]);
        const categoryData = await categoryResponse.json();
        const featuredData = await featuredResponse.json();

        if (!ignore) {
          setCategories(categoryData);
          setFeatured(featuredData);
        }
      } catch (err) {
        // The main product list shows its own error message, so stay quiet here
      }
    }

    loadExtras();
    return () => {
      ignore = true;
    };
  }, [retryCount]);

  // ----- Fetch products (runs on first load and whenever the category changes) -----
  useEffect(() => {
    let ignore = false;

    async function loadProducts() {
      setLoading(true);
      setError("");

      try {
        const url =
          category === "all"
            ? `${API_URL}/products`
            : `${API_URL}/products/category/${encodeURIComponent(category)}`;

        const response = await fetch(url);
        if (!response.ok) {
          throw new Error(`Server responded with status ${response.status}`);
        }
        const data = await response.json();

        if (!ignore) {
          setProducts(data);
        }
      } catch (err) {
        if (!ignore) {
          setError(
            "We couldn't load the products. Check your internet connection and try again."
          );
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadProducts();
    return () => {
      ignore = true;
    };
  }, [category, retryCount]);

  // ----- Scroll to the products section when the URL has #products -----
  useEffect(() => {
    if (hash === "#products") {
      const section = document.getElementById("products");
      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [hash]);

  // ----- Search by title, then sort by price -----
  let visibleProducts = products.filter((product) =>
    product.title.toLowerCase().includes(search.toLowerCase().trim())
  );

  if (sort === "low") {
    visibleProducts = [...visibleProducts].sort((a, b) => a.price - b.price);
  } else if (sort === "high") {
    visibleProducts = [...visibleProducts].sort((a, b) => b.price - a.price);
  }

  const handleClearFilters = () => {
    setSearch("");
    setCategory("all");
    setSort("default");
  };

  return (
    <div>
      {/* Hero banner */}
      <section className="hero">
        <div className="container hero__inner">
          <h1 className="hero__title">Everything you need, delivered to your door.</h1>
          <p className="hero__text">
            Browse clothing, jewelery and electronics at prices that make sense.
            Add what you like to your cart and check out in minutes.
          </p>
          <a href="#products" className="btn btn-light">
            Shop Now
          </a>
        </div>
      </section>

      {/* Latest products (GET /products?limit=5&sort=desc) */}
      {featured.length > 0 && (
        <section className="section container">
          <h2 className="section__title">Latest arrivals</h2>
          <div className="product-grid">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      {/* All products with search / filter / sort */}
      <section id="products" className="section container">
        <h2 className="section__title">All products</h2>

        <div className="toolbar">
          <SearchBar value={search} onChange={setSearch} />
          <CategoryFilter
            categories={categories}
            selected={category}
            onChange={setCategory}
          />
          <SortFilter value={sort} onChange={setSort} />
        </div>

        {loading && <Loading message="Loading products..." />}

        {!loading && error && (
          <div className="message-box message-box--error" role="alert">
            <p>{error}</p>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => setRetryCount(retryCount + 1)}
            >
              Try Again
            </button>
          </div>
        )}

        {!loading && !error && visibleProducts.length === 0 && (
          <div className="message-box">
            <p>No products match your search.</p>
            <button
              type="button"
              className="btn btn-outline"
              onClick={handleClearFilters}
            >
              Clear filters
            </button>
          </div>
        )}

        {!loading && !error && visibleProducts.length > 0 && (
          <>
            <p className="result-count">
              Showing {visibleProducts.length} of {products.length} products
            </p>
            <div className="product-grid">
              {visibleProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </>
        )}
      </section>
    </div>
  );
}

export default Home;
