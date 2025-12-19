import { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo-BfNap0Pe.png";

export default function SideNav({ open, setOpen }) {
  return (
    <>
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="lg:hidden fixed top-4 left-4 z-50 bg-amber-600 text-white px-3 py-2 rounded-lg shadow"
        >
          ☰
        </button>
      )}

      <aside
        className={`
    fixed lg:static top-0 left-0 h-screen w-64 bg-white px-6 py-8 z-40
    transition-transform duration-300
    ${open ? "translate-x-0" : "-translate-x-full"}
    lg:translate-x-0
  `}
      >
        <button
          onClick={() => setOpen(false)}
          className="lg:hidden absolute top-4 right-4 text-xl"
        >
          ✕
        </button>

        <div className="mb-10 flex justify-center">
          <img src={logo} className="w-40" />
        </div>

        <div className="space-y-4">
          <button className="w-full flex gap-3 px-5 py-3 rounded-xl bg-amber-600 text-white font-pacifico hover:scale-105 ">
            <Link to="/"> 🍽️ Meals</Link>
          </button>
          <button className="w-full flex gap-3 px-5 py-3 rounded-xl border font-pacifico hover:scale-105 ">
            🥕 Ingredients
          </button>
          <button className="w-full flex gap-3 px-5 py-3 rounded-xl border font-pacifico hover:scale-105 ">
            🌍 Area
          </button>
        </div>
      </aside>
    </>
  );
}
