import React, { useState } from "react";
import { motion } from "framer-motion";
import { Menu, ShoppingCart, Trash, X } from "lucide-react";

// Tony's Tasty's Bakery Website - Full Multi-Page Setup
// Cash App: $heartandsoul15

export default function TonysTastysWebsite() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState([]);

  // Sample products for each category
  const products = {
    brownies: [
      { id: 1, name: "Chocolate Brownie" },
      { id: 2, name: "Fudge Brownie" },
    ],
    cakes: [
      { id: 3, name: "Vanilla Cake" },
      { id: 4, name: "Chocolate Cake" },
    ],
    cookies: [
      { id: 5, name: "Chocolate Chip Cookie" },
      { id: 6, name: "Oatmeal Cookie" },
    ],
    pies: [
      { id: 7, name: "Apple Pie" },
      { id: 8, name: "Pumpkin Pie" },
    ],
  };

  const batchPricing = {
    brownies: [20,30,40],
    cookies: [20,30,40],
    cakes: [10,20,30],
    pies: [10,20,30],
  };

  const addToCart = (product, category, batchIndex) => {
    const price = batchPricing[category][batchIndex];
    const existing = cart.find(i => i.id === product.id);
    if (existing) {
      setCart(cart.map(i => i.id === product.id ? {...i, batch: batchIndex+1, price} : i));
    } else {
      setCart([...cart, { ...product, category, batch: batchIndex+1, price }]);
    }
  };

  const removeFromCart = (id) => setCart(cart.filter(i=>i.id!==id));
  const subtotal = cart.reduce((s,i)=>s+i.price,0);
  const tax = +(subtotal*0.07).toFixed(2);
  const total = +(subtotal+tax).toFixed(2);
  const cashAppLink = `https://cash.app/$heartandsoul15/${total.toFixed(2)}`;

  return (
    <div className="min-h-screen bg-gradient-to-b from-beige-100 to-white text-brown-900">
      {/* Header */}
      <header className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
        <button onClick={()=>setMenuOpen(true)} className="p-2 rounded-md"><Menu size={24} /></button>
        <h1 className="text-lg font-semibold">Welcome to Tony's Tasty's</h1>
        <div className="relative">
          <button onClick={()=>setCartOpen(true)}>
            <ShoppingCart size={24} />
            {cart.length>0 && <span className="absolute -top-2 -right-2 bg-amber-700 text-white text-xs px-2 py-0.5 rounded-full">{cart.length}</span>}
          </button>
        </div>
      </header>

      {/* Slide-out Menu */}
      {menuOpen && <motion.nav initial={{x:-300}} animate={{x:0}} exit={{x:-300}} transition={{duration:0.3}} className="fixed top-0 left-0 h-full w-64 bg-beige-100 shadow-lg z-50 p-6 flex flex-col gap-4">
        <button onClick={()=>setMenuOpen(false)} className="mb-4 text-brown-700">Close ×</button>
        {['Home','Brownies','Cakes','Cookies','Pies','Contact Me'].map(item=><a key={item} href={`#${item.toLowerCase().replace(' ','')}`} className="font-semibold hover:text-amber-700" onClick={()=>setMenuOpen(false)}>{item}</a>)}
      </motion.nav>}

      {/* Slide-out Cart from the RIGHT side */}
      {cartOpen && <motion.div initial={{x:300}} animate={{x:0}} exit={{x:300}} transition={{duration:0.3}} className="fixed top-0 right-0 h-full w-80 bg-white shadow-lg z-50 p-6 flex flex-col">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">Your Cart</h2>
          <button onClick={()=>setCartOpen(false)}><X size={20} /></button>
        </div>
        <div className="flex-1 overflow-y-auto">
          {cart.map(item=>(
            <div key={item.id} className="flex justify-between items-center mb-2">
              <div>
                <p className="font-semibold">{item.name}</p>
                <p>Batch: {item.batch} - ${item.price}</p>
              </div>
              <button onClick={()=>removeFromCart(item.id)}><Trash size={16} /></button>
            </div>
          ))}
          {cart.length===0 && <p>Your cart is empty.</p>}
        </div>
        <div className="mt-4">
          <p>Subtotal: ${subtotal.toFixed(2)}</p>
          <p>Tax: ${tax.toFixed(2)}</p>
          <p className="font-semibold">Total: ${total.toFixed(2)}</p>
          <a href="/checkout" className="block mt-2 bg-amber-700 text-white text-center py-2 rounded">Checkout</a>
        </div>
      </motion.div>}

      {/* Home Page Content */}
      <main className="max-w-6xl mx-auto px-6 py-12">
        <section id="home" className="grid md:grid-cols-1 gap-12">
          <div className="mb-6 h-64 w-full bg-beige-50 flex items-center justify-center">Hero image upload here</div>
          <p>Every dessert we make is baked with love, faith, and dedication.</p>
          <div className="mt-2 h-48 w-full bg-beige-50 flex items-center justify-center">Upload photo here</div>
          <p>As a small, family-owned bakery, we pour our hearts into every batch — from our gooey brownies to our golden pies — because we believe that good food made with care brings people together.</p>
          <div className="mt-2 h-48 w-full bg-beige-50 flex items-center justify-center">Upload photo here</div>
          <p>Our faith in God inspires everything we do. We’re blessed to share our gifts with our community, one sweet treat at a time. Each recipe is made from scratch, with patience, prayer, and a passion for spreading joy through every bite.</p>
          <div className="mt-2 h-48 w-full bg-beige-50 flex items-center justify-center">Upload photo here</div>
          <h2 className="mt-6 text-2xl font-bold">“Let all that you do be done in love – 1 Corinthians 16:14”</h2>
          <div className="mt-2 h-48 w-full bg-beige-50 flex items-center justify-center">Upload photo here</div>
        </section>
      </main>

      {/* Dessert Pages would be routed separately (Brownies, Cakes, Cookies, Pies) with same layout and Add to Cart logic */}
    </div>
  );
}