import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./index.css";

function ItemsDetails() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [item, setItem] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [quantity, setQuantity] = useState(1);
    const [added, setAdded] = useState(false);

    useEffect(() => {

        const fetchItem = async () => {

            try {

                const response = await fetch(`https://friends-cafe-backend-1.onrender.com/fooditems/${id}`);
                const data = await response.json();

                if (!response.ok) {
                    setError("Item not found");
                    return;
                }

                setItem(data);

            } catch (e) {

                setError("Cannot connect to server");

            } finally {

                setLoading(false);

            }

        };

        fetchItem();

    }, [id]);

    const handleAddToCart = () => {

        const existingCart = JSON.parse(localStorage.getItem("cart")) || [];
        const existingItem = existingCart.find((i) => i._id === item._id);

        if (existingItem) {

            const updatedCart = existingCart.map((i) =>
                i._id === item._id
                    ? { ...i, quantity: i.quantity + quantity }
                    : i
            );

            localStorage.setItem("cart", JSON.stringify(updatedCart));

        } else {

            const updatedCart = [...existingCart, { ...item, quantity }];
            localStorage.setItem("cart", JSON.stringify(updatedCart));

        }

        setAdded(true);

        setTimeout(() => {
            navigate("/cart");
        }, 800);

    };

    /* ── Loading ── */
    if (loading) {
        return (
            <div className="details-state">
                <div className="details-spinner" />
                <p>Loading item...</p>
            </div>
        );
    }

    /* ── Error ── */
    if (error) {
        return (
            <div className="details-state">
                <span className="details-state__icon">⚠️</span>
                <p>{error}</p>
                <button
                    className="details-back-btn"
                    onClick={() => navigate(-1)}
                >
                    ← Go Back
                </button>
            </div>
        );
    }

    return (

        <div className="details-wrapper">

            <div className="details-page">

                {/* ── Left Side — Image ── */}
                <div className="details-left">

                    <div className="details-img-wrap">
                        <img
                            src={item.image}
                            alt={item.name}
                            className="details-image"
                            onError={e => {
                                e.target.src = "https://placehold.co/600x500/f5ebe0/c87941?text=☕";
                            }}
                        />
                        <div className="details-img-badge">
                            ☕ Cafe Special
                        </div>
                    </div>

                </div>

                {/* ── Right Side — Info ── */}
                <div className="details-right">

                    {/* Back Button */}
                    <button
                        className="details-back-btn"
                        onClick={() => navigate(-1)}
                    >
                        ← Back to Menu
                    </button>

                    {/* Tag */}
                    <span className="details-tag">
                        Friends Cafe
                    </span>

                    {/* Name */}
                    <h1 className="details-name">
                        {item.name}
                    </h1>

                    {/* Description */}
                    <p className="details-description">
                        {item.description}
                    </p>

                    {/* Divider */}
                    <div className="details-divider" />

                    {/* Price */}
                    <div className="details-price-row">
                        <span className="details-price-label">Price</span>
                        <span className="details-price">₹{item.price}</span>
                    </div>

                    {/* Quantity */}
                    <div className="details-quantity-row">

                        <span className="details-price-label">Quantity</span>

                        <div className="details-quantity">

                            <button
                                className="details-quantity__btn"
                                onClick={() => setQuantity(q => Math.max(1, q - 1))}
                            >
                                −
                            </button>

                            <span className="details-quantity__count">
                                {quantity}
                            </span>

                            <button
                                className="details-quantity__btn"
                                onClick={() => setQuantity(q => q + 1)}
                            >
                                +
                            </button>

                        </div>

                    </div>

                    {/* Total */}
                    <div className="details-total">
                        <span>Total</span>
                        <span className="details-total__price">
                            ₹{item.price * quantity}
                        </span>
                    </div>

                    {/* Add to Cart Button */}
                    <button
                        className={`details-cart-btn ${added ? "details-cart-btn--added" : ""}`}
                        onClick={handleAddToCart}
                        disabled={added}
                    >
                        {added ? "Added! Redirecting..." : "🛒 Add to Cart"}
                    </button>

                </div>

            </div>

        </div>

    );

}

export default ItemsDetails;