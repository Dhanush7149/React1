import React, { useContext } from "react";
import { CartContext } from "../Finpro/CartContext";

export default function Garmen() {
  const { addToCart } = useContext(CartContext);

  const products = [
    { id: 1, name: "Men's Denim Jacket", price: 2499, image: "https://p2.piqsels.com/preview/863/471/674/man-boy-blue-holding.jpg" },
    { id: 2, name: "Women's Summer Dress", price: 1999, image: "https://p2.piqsels.com/preview/232/96/962/hunter-forester-the-huntsman-shotgun.jpg" },
    { id: 3, name: "Casual T-Shirt", price: 999, image: "https://p0.piqsels.com/preview/137/954/372/fashion-mens-fashion-clothes-t-shirts.jpg" },
    { id: 4, name: "Hooded Sweatshirt", price: 1799, image: "https://p3.hippopx.com/preview/481/278/hooded-archer-bow-and-arrows-dense-forest-hunting-scene-man-wearing-hood-preparing-arrows-outdoor-archery-medieval-archer-forest-hunting-green-hood.jpg" }
  ];

  return (
    <section className="products">
      <h2>Featured Products</h2>

      <div className="product-grid">
        {products.map((product) => (
          <div className="product-card" key={product.id}>
            <img src={product.image} alt={product.name} />
            <h3>{product.name}</h3>
            <p>₹{product.price}</p>

            <button
              className="btn small-btn"
              onClick={() => addToCart(product)}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}