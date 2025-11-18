import React, { useState } from "react";
import { IoIosArrowDown } from "react-icons/io";
import { FiLogIn } from "react-icons/fi";
import { RxHamburgerMenu } from "react-icons/rx";
import { IoClose } from "react-icons/io5";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="flex justify-between items-center px-6 md:px-10 lg:px-20 py-3 border-b border-gray-200 bg-white">

        <div className="text-xl font-bold text-gray-900">ModeUI</div>

        <nav className="hidden lg:flex space-x-6 text-gray-700 text-sm font-semibold">
          <a href="#" className="flex items-center gap-1 hover:text-gray-600 transition">
            Card access
            <IoIosArrowDown className="text-sm mt-[2px]" />
          </a>
          <a href="#" className="hover:text-gray-600 transition">Banking</a>
          <a href="#" className="hover:text-gray-600 transition">Processing</a>
          <a href="#" className="hover:text-gray-600 transition">About</a>
          <a href="#" className="hover:text-gray-600 transition">Career</a>
          <a href="#" className="hover:text-gray-600 transition">Contact</a>
        </nav>

        <div className="flex items-center gap-4">
          <button className="flex items-center gap-2 bg-gray-100 text-secondary px-4 py-1.5 rounded-lg hover:bg-gray-200 transition font-medium text-sm">
            Login <FiLogIn className="text-lg" />
          </button>

          <button
            className="block lg:hidden text-gray-700 text-2xl"
            onClick={() => setOpen(true)}
          >
            <RxHamburgerMenu />
          </button>
        </div>
      </header>


      {open && (
        <div className="lg:hidden fixed inset-0 bg-black/40 z-40" onClick={() => setOpen(false)}>
          <div
            className="absolute right-0 top-0 w-64 h-full bg-white shadow-lg p-6 flex flex-col gap-6 animate-slideIn"
            onClick={(e) => e.stopPropagation()}
          >
  
            <button className="text-2xl mb-4 text-gray-600" onClick={() => setOpen(false)}>
              <IoClose />
            </button>

            <a href="#" className="flex items-center gap-1 text-gray-800 text-base font-medium hover:text-gray-800 transition">
              Card access
              <IoIosArrowDown className="text-sm mt-[2px]" />
            </a>
            <a href="#" className="text-gray-800 text-base font-medium">Banking</a>
            <a href="#" className="text-gray-800 text-base font-medium">Processing</a>
            <a href="#" className="text-gray-800 text-base font-medium">About</a>
            <a href="#" className="text-gray-800 text-base font-medium">Career</a>
            <a href="#" className="text-gray-800 text-base font-medium">Contact</a>

          <button className="flex items-center gap-2 bg-gray-100 text-secondary px-4 py-1.5 rounded-lg hover:bg-gray-200 transition font-medium text-base">
            Login <FiLogIn className="text-lg" />
          </button>
          </div>
        </div>
      )}

      {/* Animation */}
      <style>{`
        @keyframes slideIn {
          from {
            transform: translateX(100%);
          }
          to {
            transform: translateX(0);
          }
        }
        .animate-slideIn {
          animation: slideIn 0.3s ease-out;
        }
      `}</style>
    </>
  );
}
