import React, { useContext } from "react";
import { CartContext } from "./CartContext";

export default function Shop() {
  const { addToCart } = useContext(CartContext);

  const products = [
    { id: 1, name: "Men's Denim Jacket", price: 2499, image: "https://p2.piqsels.com/preview/863/471/674/man-boy-blue-holding.jpg" },
    { id: 2, name: "Women's Summer Dress", price: 1999, image: "https://p2.piqsels.com/preview/232/96/962/hunter-forester-the-huntsman-shotgun.jpg" },
    { id: 3, name: "Casual T-Shirt", price: 999, image: "https://p0.piqsels.com/preview/137/954/372/fashion-mens-fashion-clothes-t-shirts.jpg" },
    { id: 4, name: "Hooded Sweatshirt", price: 1799, image: "https://p3.hippopx.com/preview/481/278/hooded-archer-bow-and-arrows-dense-forest-hunting-scene-man-wearing-hood-preparing-arrows-outdoor-archery-medieval-archer-forest-hunting-green-hood.jpg" },

    { id: 5, name: "Formal Blazer", price: 3499, image: "https://p0.piqsels.com/preview/954/615/809/25-30-years-beautiful-black-jacket-girl.jpg" },
    { id: 6, name: "Sports Shorts", price: 799, image: "https://p0.piqsels.com/preview/831/619/611/20-25-year-old-adult-athlete-athletic.jpg" },
    { id: 7, name: "Winter Coat", price: 4299, image: "https://p0.piqsels.com/preview/229/881/137/coat-cold-female-girl.jpg" },
    { id: 8, name: "Classic Jeans", price: 1599, image: "https://p0.piqsels.com/preview/238/354/573/santa-maria-united-states-transportation-automobile.jpg" }
  ];

  return (
    <div className="products">
      <h2>Our Collection</h2>
      <div className="product-grid">
        {products.map((item) => (
          <div key={item.id} className="product-card">
            <img src={item.image} alt={item.name} />
            <h3>{item.name}</h3>
            <p>₹ {item.price}</p>
            <button className="btn" onClick={() => addToCart(item)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}