import { useState, useEffect } from "react";
import "./index.css";

function AdminOrders() {

    const [orders, setOrders]   = useState([]);
    const [loading, setLoading] = useState(true);

    // ── Fetch Orders ──
    useEffect(() => {
        fetch("https://friends-cafe-backend-1.onrender.com/orders")
            .then((res) => res.json())
            .then((data) => {
                setOrders(data);
                setLoading(false);
            })
            .catch((err) => {
                console.log(err);
                setLoading(false);
            });
    }, []);

    // ── Delete Order ──
    const handleDelete = async (id) => {

        if (!window.confirm("Delete this order?")) return;

        await fetch(`https://friends-cafe-backend.onrender.com
/orders/${id}`, {
            method: "DELETE",
        });

        setOrders((prev) =>
            prev.filter((o) => o._id !== id)
        );

    };

    if (loading) return <p className="ao-loading">Loading orders...</p>;

    if (orders.length === 0) return <p className="ao-loading">No orders yet.</p>;

    return (

        <div className="ao-wrapper">

            <h1 className="ao-title">All Orders</h1>

            <div className="ao-table-wrap">

                <table className="ao-table">

                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Name</th>
                            <th>Phone</th>
                            <th>Address</th>
                            <th>Items</th>
                            <th>Total</th>
                            <th>Status</th>
                            <th>Remove</th>
                        </tr>
                    </thead>

                    <tbody>
                        {orders.map((order, i) => (

                            <tr key={order._id}>

                                <td>{i + 1}</td>

                                <td>{order.customerName}</td>

                                <td>{order.phoneNumber}</td>

                                <td>{order.address}</td>

                                <td>
                                    {order.items.map((item, j) => (
                                        <span
                                            key={j}
                                            className="ao-badge"
                                        >
                                            {item.name} ×{item.quantity}
                                        </span>
                                    ))}
                                </td>

                                <td className="ao-price">
                                    ₹{order.totalPrice}
                                </td>

                                <td>
                                    <span className={`ao-status ao-status--${(order.status || "pending").toLowerCase()}`}>
                                        {order.status || "Pending"}
                                    </span>
                                </td>

                                <td>
                                    <button
                                        className="ao-delete-btn"
                                        onClick={() =>
                                            handleDelete(order._id)
                                        }
                                    >
                                        🗑 Remove
                                    </button>
                                </td>

                            </tr>

                        ))}
                    </tbody>

                </table>

            </div>

        </div>

    );

}

export default AdminOrders;