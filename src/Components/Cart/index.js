import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./index.css";

function CartPage() {

    const [cart, setCart] = useState([]);
    const [orderSuccess, setOrderSuccess] = useState(false);
    const [placedOrder, setPlacedOrder] = useState(null);

    // Customer Details
    const [customerName, setCustomerName] = useState("");
    const [phoneNumber, setPhoneNumber] = useState("");
    const [address, setAddress] = useState("");

    const navigate = useNavigate();

    // ── Load Cart ──
    useEffect(() => {

        const storedCart =
            JSON.parse(localStorage.getItem("cart")) || [];

        setCart(storedCart);

    }, []);

    // ── Increase Quantity ──
    const handleIncrease = (id) => {

        const updatedCart = cart.map((item) =>
            item._id === id
                ? { ...item, quantity: item.quantity + 1 }
                : item
        );

        setCart(updatedCart);

        localStorage.setItem(
            "cart",
            JSON.stringify(updatedCart)
        );

    };

    // ── Decrease Quantity ──
    const handleDecrease = (id) => {

        const updatedCart = cart.map((item) =>
            item._id === id && item.quantity > 1
                ? { ...item, quantity: item.quantity - 1 }
                : item
        );

        setCart(updatedCart);

        localStorage.setItem(
            "cart",
            JSON.stringify(updatedCart)
        );

    };

    // ── Remove Item ──
    const handleRemove = (id) => {

        const updatedCart = cart.filter(
            (item) => item._id !== id
        );

        setCart(updatedCart);

        localStorage.setItem(
            "cart",
            JSON.stringify(updatedCart)
        );

    };

    // ── Clear Cart ──
    const handleClear = () => {

        setCart([]);

        localStorage.removeItem("cart");

    };

    // ── Total Price ──
    const totalPrice = cart.reduce(
        (sum, item) =>
            sum + item.price * item.quantity,
        0
    );

    // ── Place Order ──
    const handlePlaceOrder = async () => {

        // Validation
        if (
            !customerName ||
            !phoneNumber ||
            !address
        ) {
            alert("Please fill all details");
            return;
        }

        const orderData = {

            customerName,
            phoneNumber,
            address,

            items: cart.map((item) => ({
                name: item.name,
                price: item.price,
                quantity: item.quantity,
                image: item.image,
            })),

            totalPrice,

        };

        try {

            const response = await fetch(
                "https://friends-cafe-backend-1.onrender.com/orders",
                {
                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json",
                    },

                    body: JSON.stringify(orderData),
                }
            );

            const data = await response.json();

            if (response.ok) {

                // Save order details before clearing
                setPlacedOrder(orderData);

                // Clear cart and inputs
                localStorage.removeItem("cart");
                setCart([]);
                setCustomerName("");
                setPhoneNumber("");
                setAddress("");

                // Show success screen
                setOrderSuccess(true);

            } else {

                alert(data.error);

            }

        } catch (error) {

            console.log(error);

            alert("Server Error");

        }

    };

    // ── Order Success Screen ──
    if (orderSuccess) {

        return (

            <div className="cart-empty">

                <span className="cart-empty__icon">
                    <img src="https://res.cloudinary.com/dqcwvoqyh/image/upload/v1779945519/package-cardboard-box-with-pin-map-location-check-point-symbol-for-success-order-delivered-to-destination-3d-rendered-icon-illustration-design-png_djsemw.png" alt="Success" className="Success-img" />
                </span>

                <h2 className="cart-empty__title">
                    Order Placed Successfully!
                </h2>

                <p className="cart-empty__sub">
                    Thanks for your order. We're
                    getting it ready for you!
                </p>

                {/* Order Details */}
                {placedOrder && (

                    <div
                        className="cart-summary"
                        style={{ textAlign: "left", marginTop: "1rem" }}
                    >

                        <h3 className="cart-summary__title">
                            Order Details
                        </h3>

                        <div className="cart-summary__rows">

                            <div className="cart-summary__row">
                                <span> Name</span>
                                <span>{placedOrder.customerName}</span>
                            </div>

                            <div className="cart-summary__row">
                                <span> Phone</span>
                                <span>{placedOrder.phoneNumber}</span>
                            </div>

                            <div className="cart-summary__row">
                                <span> Address</span>
                                <span>{placedOrder.address}</span>
                            </div>

                        </div>

                        <div className="cart-summary__divider" />

                        <h3 className="cart-summary__title">
                            Items Ordered
                        </h3>

                        <div className="cart-summary__rows">

                            {placedOrder.items.map((item, index) => (

                                <div
                                    className="cart-summary__row"
                                    key={index}
                                >

                                    <span>
                                        {item.name} × {item.quantity}
                                    </span>

                                    <span>
                                        ₹{item.price * item.quantity}
                                    </span>

                                </div>

                            ))}

                        </div>

                        <div className="cart-summary__divider" />

                        <div className="cart-summary__total">
                            <span>Total</span>
                            <span>₹{placedOrder.totalPrice}</span>
                        </div>

                    </div>

                )}

                <button
                    className="cart-empty__btn"
                    onClick={() => {
                        setOrderSuccess(false);
                        setPlacedOrder(null);
                        navigate("/menu");
                    }}
                >
                    Back to Menu
                </button>

            </div>

        );

    }

    // ── Empty Cart ──
    if (cart.length === 0) {

        return (

            <div className="cart-empty">

                <span className="cart-empty__icon">
                    🛒
                </span>

                <h2 className="cart-empty__title">
                    Your cart is empty
                </h2>

                <p className="cart-empty__sub">
                    Add some delicious items
                    from our menu!
                </p>

                <button
                    className="cart-empty__btn"
                    onClick={() => navigate("/menu")}
                >
                    Browse Menu
                </button>

            </div>

        );

    }

    return (

        <div className="cart-wrapper">

            <div className="cart-page">

                {/* Header */}
                <div className="cart-header">

                    <div>

                        <span className="cart-tag">
                            Friends Cafe
                        </span>

                        <h1 className="cart-title">
                            Your Cart
                        </h1>

                        <p className="cart-sub">
                            {cart.length} item(s) in your cart
                        </p>

                    </div>

                    <button
                        className="cart-clear-btn"
                        onClick={handleClear}
                    >
                        🗑 Clear All
                    </button>

                </div>

                <div className="cart-body">

                    {/* Cart Items */}
                    <div className="cart-items">

                        {cart.map((item) => (

                            <div
                                className="cart-card"
                                key={item._id}
                            >

                                {/* Image */}
                                <div className="cart-card__img-wrap">

                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="cart-card__img"
                                    />

                                </div>

                                {/* Details */}
                                <div className="cart-card__details">

                                    <h3 className="cart-card__name">
                                        {item.name}
                                    </h3>

                                    <p className="cart-card__desc">
                                        {item.description}
                                    </p>

                                    <span className="cart-card__price">
                                        ₹{item.price}
                                    </span>

                                </div>

                                {/* Actions */}
                                <div className="cart-card__actions">

                                    <div className="cart-quantity">

                                        <button
                                            className="cart-quantity__btn"
                                            onClick={() =>
                                                handleDecrease(item._id)
                                            }
                                        >
                                            −
                                        </button>

                                        <span className="cart-quantity__count">
                                            {item.quantity}
                                        </span>

                                        <button
                                            className="cart-quantity__btn"
                                            onClick={() =>
                                                handleIncrease(item._id)
                                            }
                                        >
                                            +
                                        </button>

                                    </div>

                                    <span className="cart-card__subtotal">
                                        ₹
                                        {item.price *
                                            item.quantity}
                                    </span>

                                    <button
                                        className="cart-card__remove"
                                        onClick={() =>
                                            handleRemove(item._id)
                                        }
                                    >
                                        ✕
                                    </button>

                                </div>

                            </div>

                        ))}

                    </div>

                    {/* Order Summary */}
                    <div className="cart-summary">

                        <h2 className="cart-summary__title">
                            Order Summary
                        </h2>

                        {/* Customer Inputs */}

                        <input
                            type="text"
                            placeholder="Enter Name"
                            value={customerName}
                            onChange={(e) =>
                                setCustomerName(e.target.value)
                            }
                            className="cart-input"
                        />

                        <input
                            type="text"
                            placeholder="Enter Phone Number"
                            value={phoneNumber}
                            onChange={(e) =>
                                setPhoneNumber(e.target.value)
                            }
                            className="cart-input"
                        />

                        <textarea
                            placeholder="Enter Address"
                            value={address}
                            onChange={(e) =>
                                setAddress(e.target.value)
                            }
                            className="cart-textarea"
                        />

                        {/* Items */}
                        <div className="cart-summary__rows">

                            {cart.map((item) => (

                                <div
                                    className="cart-summary__row"
                                    key={item._id}
                                >

                                    <span>
                                        {item.name} ×{" "}
                                        {item.quantity}
                                    </span>

                                    <span>
                                        ₹
                                        {item.price *
                                            item.quantity}
                                    </span>

                                </div>

                            ))}

                        </div>

                        <div className="cart-summary__divider" />

                        {/* Total */}
                        <div className="cart-summary__total">

                            <span>Total</span>

                            <span>₹{totalPrice}</span>

                        </div>

                        {/* Buttons */}
                        <button
                            className="cart-checkout-btn"
                            onClick={handlePlaceOrder}
                        >
                            Place Order
                        </button>

                        <button
                            className="cart-continue-btn"
                            onClick={() =>
                                navigate("/menu")
                            }
                        >
                            ← Continue Shopping
                        </button>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default CartPage;