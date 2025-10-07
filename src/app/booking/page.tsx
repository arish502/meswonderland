"use client";

import { useState } from "react";

export default function TicketBooking() {
  const [name, setName] = useState("");
  const [adults, setAdults] = useState(1);
  const [hasKids, setHasKids] = useState("no");
  const [kids, setKids] = useState(0);
  const [tickets, setTickets] = useState(1);
  const [premium, setPremium] = useState("no");
  const [rides, setRides] = useState<string[]>([]);
  const [stay, setStay] = useState("no");
  const [date, setDate] = useState("");
  const [payment, setPayment] = useState("bank");
  const [confirmed, setConfirmed] = useState(false);

  const rideOptions = [
    "Roller Coaster",
    "Ferris Wheel",
    "Haunted Mansion",
    "Water Splash",
    "Space Tower",
    "Jungle Safari",
    "Pirate Ship",
    "Magic Show",
    "Go-Kart Arena",
    "Laser Tag",
    "Bumper Cars",
    "Horror Tunnel",
    "Mini Train Ride",
    "4D Cinema",
    "Wave Pool",
    "Free Fall Drop",
    "Carousel",
    "Adventure Maze",
    "Dinosaur Park",
    "Virtual Reality Ride",
  ];

  const baseCost = adults * 1000 + (hasKids === "yes" ? kids * 500 : 0);
  const premiumFee = premium === "yes" ? 500 : 0;
  const stayCost = stay === "yes" ? 1500 : 0;
  const totalCost = tickets * (baseCost + premiumFee + stayCost);

  const toggleRide = (ride: string) => {
    setRides((prev) =>
      prev.includes(ride)
        ? prev.filter((r) => r !== ride)
        : [...prev, ride]
    );
  };

  if (confirmed) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-purple-600 via-pink-500 to-yellow-400 text-white text-center p-6">
        <div className="bg-white text-gray-800 p-10 rounded-3xl shadow-2xl w-full max-w-lg animate-fade-in">
          <h1 className="text-4xl font-extrabold text-purple-700 mb-4">
            🎟️ Thank You, {name || "Guest"}!
          </h1>
          <p className="text-lg mb-2">Your booking has been confirmed.</p>
          <p className="text-md mb-4">
            Date: <strong>{date || "N/A"}</strong>
          </p>
          <p className="text-lg text-green-600 font-semibold mb-6">
            Total Paid: ₹{totalCost}
          </p>
          <p className="text-gray-700">
            We can’t wait to welcome you to <strong>MES WonderLand</strong>! 🎡
          </p>
          <p className="text-gray-600 mt-4">📍 Marine Drive, Kochi, Kerala</p>
          <button
            onClick={() => setConfirmed(false)}
            className="mt-8 bg-purple-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-purple-700 transition"
          >
            ← Back to Booking
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-indigo-700 via-purple-600 to-pink-500 p-6 text-white">
      <div className="bg-white text-gray-900 shadow-2xl rounded-3xl p-10 w-full max-w-3xl relative">
        <h1 className="text-4xl font-extrabold text-center text-purple-700 mb-8">
          🎢 MES WonderLand — Premium Ticket Booking 🎡
        </h1>

        {/* Name */}
        <div className="mb-5">
          <label className="block text-lg font-semibold mb-2">Full Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-1/2 px-4 py-2 border rounded-lg bg-gray-100 focus:ring-2 focus:ring-purple-500 focus:outline-none"
            placeholder="Enter your full name"
          />
        </div>

        {/* Adults */}
        <div className="mb-5 flex items-center gap-4">
          <label className="text-lg font-semibold">Adults (₹1000 each):</label>
          <input
            type="number"
            min="1"
            value={adults}
            onChange={(e) => setAdults(Number(e.target.value))}
            className="w-24 px-3 py-2 border rounded-lg bg-gray-100 focus:ring-2 focus:ring-purple-500 focus:outline-none"
          />
        </div>

        {/* Kids */}
        <div className="mb-5">
          <label className="block text-lg font-semibold mb-2">
            Are there any kids?
          </label>
          <select
            value={hasKids}
            onChange={(e) => setHasKids(e.target.value)}
            className="w-1/2 px-4 py-2 border rounded-lg bg-gray-100 focus:ring-2 focus:ring-purple-500 focus:outline-none"
          >
            <option value="no">No</option>
            <option value="yes">Yes</option>
          </select>

          {hasKids === "yes" && (
            <div className="mt-4">
              <label className="block text-lg font-semibold mb-2">
                Number of Kids (₹500 each):
              </label>
              <input
                type="number"
                min="1"
                value={kids}
                onChange={(e) => setKids(Number(e.target.value))}
                className="w-24 px-3 py-2 border rounded-lg bg-gray-100 focus:ring-2 focus:ring-purple-500 focus:outline-none"
              />
            </div>
          )}
        </div>

        {/* Tickets */}
        <div className="mb-5 flex items-center gap-4">
          <label className="text-lg font-semibold">Total Tickets:</label>
          <input
            type="number"
            min="1"
            value={tickets}
            onChange={(e) => setTickets(Number(e.target.value))}
            className="w-24 px-3 py-2 border rounded-lg bg-gray-100 focus:ring-2 focus:ring-purple-500 focus:outline-none"
          />
        </div>

        {/* Premium Pass */}
        <div className="mb-5">
          <label className="block text-lg font-semibold mb-2">
            Would you like a Premium Pass? (+₹500)
          </label>
          <select
            value={premium}
            onChange={(e) => setPremium(e.target.value)}
            className="w-1/2 px-4 py-2 border rounded-lg bg-gray-100 focus:ring-2 focus:ring-purple-500 focus:outline-none"
          >
            <option value="no">No</option>
            <option value="yes">Yes</option>
          </select>
        </div>

        {/* Rides */}
        <div className="mb-5">
          <label className="block text-lg font-semibold mb-3">
            Choose Your Favorite Rides 🎠
          </label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2 max-h-48 overflow-y-scroll border rounded-lg p-3 bg-gray-50">
            {rideOptions.map((ride) => (
              <button
                key={ride}
                onClick={() => toggleRide(ride)}
                className={`px-3 py-2 rounded-md border text-sm font-medium ${
                  rides.includes(ride)
                    ? "bg-purple-600 text-white border-purple-600"
                    : "bg-white text-gray-800 border-gray-300 hover:bg-purple-100"
                }`}
              >
                {ride}
              </button>
            ))}
          </div>
        </div>

        {/* Stay Option */}
        <div className="mb-5">
          <label className="block text-lg font-semibold mb-2">
            Would you like to stay overnight? (+₹1500)
          </label>
          <select
            value={stay}
            onChange={(e) => setStay(e.target.value)}
            className="w-1/2 px-4 py-2 border rounded-lg bg-gray-100 focus:ring-2 focus:ring-purple-500 focus:outline-none"
          >
            <option value="no">No</option>
            <option value="yes">Yes</option>
          </select>
        </div>

        {/* Date */}
        <div className="mb-5">
          <label className="block text-lg font-semibold mb-2">
            Preferred Date
          </label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-1/2 px-4 py-2 border rounded-lg bg-gray-100 focus:ring-2 focus:ring-purple-500 focus:outline-none"
          />
        </div>

        {/* Payment */}
        <div className="mb-8">
          <label className="block text-lg font-semibold mb-2">
            Payment Method
          </label>
          <select
            value={payment}
            onChange={(e) => setPayment(e.target.value)}
            className="w-1/2 px-4 py-2 border rounded-lg bg-gray-100 focus:ring-2 focus:ring-purple-500 focus:outline-none"
          >
            <option value="bank">Bank Account</option>
            <option value="gpay">GPay</option>
          </select>
        </div>

        {/* Total Cost */}
        <div className="text-2xl font-bold text-center text-green-700 mb-6">
          💰 Total Cost: ₹{totalCost}
        </div>

        {/* Confirm Button */}
        <button
          onClick={() => setConfirmed(true)}
          className="w-full bg-gradient-to-r from-purple-600 via-pink-500 to-orange-400 text-white py-3 rounded-xl text-lg font-bold hover:scale-105 transition-transform shadow-lg"
        >
          Confirm Booking
        </button>

        {/* Contact Info */}
        <div className="mt-10 text-center text-gray-600 text-sm">
          <p>📍 MES WonderLand, Marine Drive, Kochi, Kerala</p>
          <p>📞 +91 98470 12345</p>
          <p>✉️ info@meswonderland.com</p>
          <div className="flex justify-center gap-5 mt-3 text-gray-500 text-lg">
            <i className="fab fa-facebook"></i>
            <i className="fab fa-instagram"></i>
            <i className="fab fa-x-twitter"></i>
            <i className="fab fa-youtube"></i>
          </div>
        </div>
      </div>
    </div>
  );
}
