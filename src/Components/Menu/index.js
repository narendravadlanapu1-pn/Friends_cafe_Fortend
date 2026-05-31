import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./index.css";

function MenuPage() {
  const [data, setData]       = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(false);
  const [search, setSearch]   = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("https://friends-cafe-backend-1.onrender.com/fooditems");
        if (!response.ok) throw new Error("Server error");
        const result = await response.json();
        setData(result);
      } catch (err) {
        console.error("Error fetching menu:", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const filtered = data.filter(item =>
    item.name?.toLowerCase().includes(search.toLowerCase()) ||
    item.description?.toLowerCase().includes(search.toLowerCase())
  );

  /* ── Loading ── */
  if (loading) {
    return (
      <div className="menu-state">
        <div className="menu-spinner" />
        <p>Brewing the menu…</p>
      </div>
    );
  }

  /* ── Error ── */
  if (error) {
    return (
      <div className="menu-state">
        <span className="menu-state__icon">⚠️</span>
        <p>Could not load the menu.</p>
        <span className="menu-state__sub">Make sure the server is running on port 5000.</span>
      </div>
    );
  }

  return (
    <section className="menu-page">

      {/* ── Page Header ── */}
      <div className="menu-page__header">
        <div className="container menu-page__header-inner">
          <span className="section-label">Friends Cafe</span>
          <h1 className="menu-page__title">Our Menu</h1>
          <p className="menu-page__sub">
            Freshly made, lovingly served — something for every craving.
          </p>

          {/* Search */}
          <div className="menu-search-wrap">
            <span className="menu-search__icon">🔍</span>
            <input
              className="menu-search"
              type="text"
              placeholder="Search drinks, bakes…"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* ── Grid ── */}
      <div className="container menu-grid-wrap">
        {filtered.length === 0 ? (
          <div className="menu-empty">
            <span>🍃</span>
            <p>No items match your search.</p>
          </div>
        ) : (
          <div className="menu-grid">
            {filtered.map((item, index) => (
              <div
                className="menu-card"
                key={item._id || index}
                style={{ animationDelay: `${index * 0.06}s` }}
              >
                <div className="menu-card__img-wrap">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="menu-card__img"
                    onError={e => {
                      e.target.src = "https://placehold.co/400x220/f5ebe0/c87941?text=☕";
                    }}
                  />
                </div>

                <div className="menu-card__body">
                  <h3 className="menu-card__name">{item.name}</h3>
                  <p className="menu-card__desc">{item.description}</p>

                  <div className="menu-card__footer">
                    <span className="menu-card__price">₹{item.price}</span>
                    <button
                      className="menu-card__btn"
                      onClick={() => navigate(`/item-details/${item._id}`)} // ✅ fixed
                    >
                      Order Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </section>
  );
}

export default MenuPage;