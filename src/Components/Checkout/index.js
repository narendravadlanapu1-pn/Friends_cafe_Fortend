import React, { useState } from "react";

function Checkout() {
  const [form, setForm] = useState({
    name: "",
    address: "",
    phone: "",
  });

  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Order Placed Successfully 🎉");

    localStorage.removeItem("cart"); // clear cart
  };

  return (
    <div className="container my-5">
      <h2>Checkout 🧾</h2>

      <form onSubmit={handleSubmit} className="mt-4">

        <input
          type="text"
          placeholder="Name"
          className="form-control mb-3"
          required
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          type="text"
          placeholder="Address"
          className="form-control mb-3"
          required
          onChange={(e) => setForm({ ...form, address: e.target.value })}
        />

        <input
          type="text"
          placeholder="Phone"
          className="form-control mb-3"
          required
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
        />

        <h4>Total: ₹{total}</h4>

        <button className="btn btn-success mt-3">
          Place Order
        </button>
      </form>
    </div>
  );
}

export default Checkout;