import { useState } from "react";
import AddButton from "../components/AddButton";
import heartCup from "../assets/heart-cup.png";
import ceramicMug from "../assets/ceramic-mug.png";
import bowMug from "../assets/bow-mug.png";
import dreamyset from "../assets/Dreamyset.jpeg";
import pinkwellnessset from "../assets/Pinkwellnessset.png";
import "../styles/Home.css";
import "../styles/Shop.css";

function Shop() {
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("default");
  const [category, setCategory] = useState("All");

  const products = [
    { id: 1, name: "Heart Shaped Ceramic Cup", price: 10, image: heartCup, category: "Mugs" },
    { id: 2, name: "Ceramic Mug", price: 15, image: ceramicMug, category: "Mugs" },
    { id: 3, name: "Bow Mug", price: 12, image: bowMug, category: "Mugs" },
    { id: 4, name: "Dreamy Set", price: 26, image: dreamyset, category: "Bundles" },
    { id: 5, name: "Pink Wellness Set", price: 75, image: pinkwellnessset, category: "Bundles" },
  ];

  let shownProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  if (category !== "All") {
    shownProducts = shownProducts.filter(
      (product) => product.category === category
    );
  }

  if (sort === "low") {
    shownProducts = [...shownProducts].sort((a, b) => a.price - b.price);
  } else if (sort === "high") {
    shownProducts = [...shownProducts].sort((a, b) => b.price - a.price);
  }

  return (
    <div className="shop">
      <div className="shop-header">
        <h1>Shop All</h1>
      </div>

      <div className="category-buttons">
        <button
          className={category === "All" ? "cat-btn active" : "cat-btn"}
          onClick={() => setCategory("All")}
        >
          All
        </button>
        <button
          className={category === "Mugs" ? "cat-btn active" : "cat-btn"}
          onClick={() => setCategory("Mugs")}
        >
          Mugs
        </button>
        <button
          className={category === "Bundles" ? "cat-btn active" : "cat-btn"}
          onClick={() => setCategory("Bundles")}
        >
          Bundles
        </button>
      </div>

      <div className="shop-controls">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="default">Sort by</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
        </select>
      </div>

      <div className="products">
        {shownProducts.length > 0 ? (
          shownProducts.map((product) => (
            <div className="card" key={product.id}>
              <img src={product.image} alt={product.name} />
              <p>{product.name}</p>
              <p className="price">${product.price}</p>
              <AddButton product={product} />
            </div>
          ))
        ) : (
          <p className="no-results">No products found 🩷</p>
        )}
      </div>
    </div>
  );
}

export default Shop;