// app/javascript/components/Navbar.jsx
import React from "react";
import { Search } from "lucide-react"; // nice clean icon set

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 bg-[#39A4E8] text-white flex justify-between items-center px-6 py-6 shadow-md">
      <h1 className="text-xl font-semibold tracking-wide">GreenPal</h1>
      <button type="button" className="hover:opacity-80">
        <Search className="w-6 h-6" />
      </button>
    </nav>
  );
};

export default Navbar;
