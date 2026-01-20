"use client";
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import Link from "next/link";
import { ArrowLeft, Trash2, ShoppingBag } from "lucide-react";
import { decreaseQty } from "@/redux/cartSlice";

const AddToCart = () => {
  const dispatch = useDispatch();
  const { items, totalQty } = useSelector((state) => state.cart);

  const totalPrice = items.reduce(
    (acc, item) =>
      acc + Number(item.price.replace("$", "")) * item.qty,
    0
  );

  return (
    <div className="min-h-screen bg-[#030303] text-white pt-28 pb-20 px-6 md:px-16">

      {/* ================= HEADER ================= */}
      <div className="max-w-6xl mx-auto mb-10 flex items-center justify-between">
        <div>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight">
            Shopping Cart
          </h1>
          <p className="text-gray-400 mt-2">
            {totalQty > 0
              ? `${totalQty} item(s) in your cart`
              : "Your cart is empty"}
          </p>
        </div>

        {/* BACK BUTTON */}
        <Link
          href="/store"
          className="flex items-center gap-2 text-sm font-semibold text-gray-300 hover:text-white transition"
        >
          <ArrowLeft size={18} />
          Back to Store
        </Link>
      </div>

      {/* ================= CONTENT ================= */}
      <div className="max-w-6xl mx-auto grid lg:grid-cols-3 gap-10">

        {/* ================= CART ITEMS ================= */}
        <div className="lg:col-span-2 space-y-5">

          {items.length === 0 ? (
            <div className="border border-white/10 rounded-2xl p-14 text-center bg-white/5">
              <ShoppingBag size={48} className="mx-auto text-gray-500 mb-4" />
              <p className="text-gray-400 mb-6">
                Your cart is currently empty
              </p>
              <Link
                href="/store"
                className="inline-block px-6 py-3 bg-blue-600 hover:bg-blue-500 rounded-full font-semibold transition"
              >
                Continue Shopping
              </Link>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="flex gap-6 p-4 border border-white/10 rounded-2xl bg-[#0b0b0b] hover:border-blue-600/40 transition"
              >
                {/* IMAGE */}
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-24 h-28 object-cover rounded-xl"
                />

                {/* PRODUCT INFO */}
                <div className="flex-1">
                  <h3 className="font-semibold leading-snug">
                    {item.name}
                  </h3>
                  <p className="text-sm text-gray-400 mt-1">
                    {item.category}
                  </p>
                  <p className="mt-2 font-bold text-blue-500">
                    {item.price}
                  </p>
                </div>

                {/* QTY + REMOVE */}
                <div className="flex flex-col items-end justify-between">
                  <span className="text-sm font-bold text-gray-300">
                    Qty: {item.qty}
                  </span>

                  {/* REMOVE ONE QTY */}
                  <button
                    onClick={() => dispatch(decreaseQty(item.id))}
                    className="flex items-center gap-1 text-sm text-red-400 hover:text-red-500 transition"
                  >
                    <Trash2 size={16} />
                    Remove
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* ================= ORDER SUMMARY ================= */}
        <div className="border border-white/10 rounded-2xl bg-[#0b0b0b] p-6 h-fit">
          <h2 className="text-xl font-bold mb-6">
            Order Summary
          </h2>

          <div className="flex justify-between text-sm text-gray-400 mb-3">
            <span>Total Items</span>
            <span>{totalQty}</span>
          </div>

          <div className="flex justify-between font-bold text-lg border-t border-white/10 pt-4 mt-4">
            <span>Total</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>

          <button
            className={`w-full mt-6 py-3 rounded-full font-bold transition
              ${
                items.length === 0
                  ? "bg-gray-600 cursor-not-allowed"
                  : "bg-blue-600 hover:bg-blue-500"
              }
            `}
            disabled={items.length === 0}
          >
            PROCEED TO CHECKOUT
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddToCart;
