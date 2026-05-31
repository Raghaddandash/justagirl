import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "../styles/Checkout.css";

function Checkout() {
  const { items, total, clearCart } = useCart();

  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [payment, setPayment] = useState("");
  const [done, setDone] = useState(false);

  function placeOrder() {
    if (name === "" || address === "" || phone === "" || payment === "") {
      alert("Please fill in all the fields.");
      return;
    }
    setDone(true);
    clearCart();
  }

  if (done) {
    return (
      <div className="checkout-page">
        <div className="thankyou">
          <div className="thankyou-icon">🎀</div>
          <h1>Thank you, {name}!</h1>
          <p>Your order has been placed. We'll deliver it with love all over Lebanon.</p>
          <Link to="/" className="btn-pink">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <h1>Checkout</h1>

      <div className="checkout-form">
        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />
        <input
          type="text"
          placeholder="Phone Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
        <select value={payment} onChange={(e) => setPayment(e.target.value)}>
          <option value="">Choose Payment Method</option>
          <option value="cash">Cash on Delivery</option>
          <option value="card">Card Payment</option>
        </select>

        <h3 className="checkout-total">Total: ${total}</h3>

        <button className="order-btn" onClick={placeOrder}>
          Place Order
        </button>
      </div>
    </div>
  );
}

export default Checkout;