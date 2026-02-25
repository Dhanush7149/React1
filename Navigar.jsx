import React from 'react'
import { Link } from 'react-router-dom'

export default function Navigar() {
  return (
    <div> <nav className="navbar">
        <div className="logo">GarmentStore</div>
        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
        <li><Link to="/Shop">Shop</Link></li>
        <li><Link to="/Aboutgar">About</Link></li>
        <li><Link to="Cart">Cart</Link></li>
         
        </ul>
      </nav></div>
  )
}
