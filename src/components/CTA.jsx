import React from "react";
import { FiCreditCard } from "react-icons/fi";
import { MdOutlineHeadset } from "react-icons/md";

export default function Cta() {
  return (
    <section className="text-center py-8 px-6 md:py-5 md:px-20 lg:py-14 rounded-t-3xl">
      <h2 className="font-manrope text-3xl lg:text-3xl md:text-4xl font-medium mb-6 lg:max-w-[28rem] md:max-w-[33rem] mx-auto">
        Unlock Limitless Possibilities with Our New Card Solutions
      </h2>
      
      <div className="flex flex-col md:flex-row justify-center gap-1">
        <button className="bg-primary text-white text-sm px-4 py-2 rounded-lg hover:bg-[#582046] transition flex items-center justify-center gap-2 w-full md:w-auto">
          Unlock your Card <FiCreditCard />
        </button>
        
        <button className="text-sm font-semibold bg-grey_button text-secondary border border-white px-4 py-2 rounded-lg hover:bg-white hover:text-gray-500 transition flex items-center justify-center gap-2 w-full md:w-auto">
          Customer Support <MdOutlineHeadset className="text-lg"/>
        </button>
      </div>
    </section>
  );
}
