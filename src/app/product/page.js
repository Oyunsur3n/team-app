"use client";

import { useEffect, useState } from "react";

export default function Page() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");

  // LEVEL 1
  // Product авах
  useEffect(() => {
    fetch("https://dummyjson.com/products?limit=20")
      .then((response) => response.___())
      .then((data) => {
        setProducts(data.___);
      });
    // localStorage дээр greeting нэртэй hello гэдэг утгыг хадгална
  }, []);

  // LEVEL 2
  // Cart-д нэмэх
  const addToCart = (product) => {
    const exists = cart.some((item) => item.id === ___);

    if (exists) {
      return;
    }

    setCart([...___, product]);
  };

  // LEVEL 3
  // Cart-аас устгах
  const removeFromCart = (id) => {
    setCart(cart.___((item) => item.id !== id));
  };

  // LEVEL 4
  // Search
  const filteredProducts = products.filter((product) => product.title.toLowerCase().includes(___.toLowerCase()));

  return (
    <div className="p-10">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Mini Shop</h1>

        <div className="text-xl">🛒 {cart.___}</div>
      </div>

      {/* LEVEL 5 */}
      <input type="text" placeholder="Search product..." value={___} onChange={(event) => setSearch(___)} className="border p-3 rounded-xl w-full mb-8" />

      <div className="grid grid-cols-4 gap-5">
        {filteredProducts.___((product) => {
          const isAdded = cart.some((item) => item.id === product.id);

          return (
            <div key={product.id} className="border rounded-xl p-4">
              <img src={product.thumbnail} className="h-40 w-full object-contain" />

              <h2 className="font-bold">{product.___}</h2>

              <p className="text-lg">${product.___}</p>

              <button onClick={() => addToCart(___)} className="bg-black text-white px-4 py-2 rounded mt-3">
                {isAdded ? "Added ✅" : "Add to cart"}
              </button>
            </div>
          );
        })}
      </div>

      <hr className="my-10" />

      <h2 className="text-2xl font-bold mb-5">Cart</h2>

      {cart.map((item) => (
        <div key={item.id} className="flex justify-between border p-3 mb-2">
          <p>
            {item.title} - ${item.price}
          </p>

          <button onClick={() => removeFromCart(___)} className="bg-red-500 text-white px-3 rounded">
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}
