"use client";

import { useState } from "react";

export default function TicketBooking() {
  const [name, setName] = useState("");
  const [adults, setAdults] = useState(1);
  const [kids, setKids] = useState(0);
  const [date, setDate] = useState("");
  const [payment, setPayment] = useState("bank");

  const totalCost = adults * 1000 + kids * 500;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-purple-600 via-pink-500 to-yellow-400 p-6">
      <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-2xl">
        <h1 className="text-3xl font-bold text-center text-purple-700 mb-6">
          🎢 MES WonderLand Ticket Booking 🎡
        </h1>

        {/* Name */}
        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-2">Your Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-1/2 px-4 py-2 border rounded-lg bg-white focus:ring-2 focus:ring-purple-500 focus:outline-none"
            placeholder="Enter your name"
          />
        </div>

        {/* Adults */}
        <div className="mb-4 flex items-center gap-4">
          <label className="text-gray-700 font-medium">Adults (₹1000 each):</label>
          <input
            type="number"
            min="1"
            value={adults}
            onChange={(e) => setAdults(Number(e.target.value))}
            className="w-24 px-3 py-2 border rounded-lg bg-white focus:ring-2 focus:ring-purple-500 focus:outline-none"
          />
        </div>

        {/* Kids */}
        <div className="mb-4 flex items-center gap-4">
          <label className="text-gray-700 font-medium">Kids (₹500 each):</label>
          <input
            type="number"
            min="0"
            value={kids}
            onChange={(e) => setKids(Number(e.target.value))}
            className="w-24 px-3 py-2 border rounded-lg bg-white focus:ring-2 focus:ring-purple-500 focus:outline-none"
          />
        </div>

        {/* Date Selector */}
        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-2">Preferred Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-1/2 px-4 py-2 border rounded-lg bg-white focus:ring-2 focus:ring-purple-500 focus:outline-none"
          />
        </div>

        {/* Payment */}
        <div className="mb-6">
          <label className="block text-gray-700 font-medium mb-2">Payment Method</label>
          <select
            value={payment}
            onChange={(e) => setPayment(e.target.value)}
            className="w-1/2 px-4 py-2 border rounded-lg bg-white focus:ring-2 focus:ring-purple-500 focus:outline-none"
          >
            <option value="bank">Bank Account</option>
            <option value="gpay">GPay</option>
          </select>
        </div>

        {/* Total Cost */}
        <div className="text-xl font-semibold text-center text-gray-800 mb-6">
          Total Cost: <span className="text-green-600">₹{totalCost}</span>
        </div>

        {/* Confirm Button */}
        <button className="w-full bg-purple-600 text-white py-3 rounded-lg text-lg font-bold hover:bg-purple-700 transition">
          Confirm Booking
        </button>

        {/* Contact Info */}
        <div className="mt-8 text-center text-gray-600">
          <p>📍 MES WonderLand, Marine Drive, Kochi</p>
          <p>📞 +91 98470 12345</p>
          <p>✉️ info@meswonderland.com</p>
        </div>
      </div>
    </div>
  );
}
