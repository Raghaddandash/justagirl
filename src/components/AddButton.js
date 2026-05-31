import { useState } from "react";
import { useCart } from "../context/CartContext";

function AddButton({ product }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  function handleClick() {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  }

  return (
    <button
      className={added ? "cart-btn-link added" : "cart-btn-link"}
      onClick={handleClick}
    >
      {added ? "Added ✓" : "Add to Cart"}
    </button>
  );
}

export default AddButton;