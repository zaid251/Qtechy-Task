import React from "react";
import phoneDisplay from "../assets/phone-display.png";
import star from "../assets/star.png";
import { FaArrowRight } from "react-icons/fa6";
import { CiCreditCard1 } from "react-icons/ci";
import { IoExpand } from "react-icons/io5";

export default function CardShowcase() {
  return (
    <section className="text-center py-10 px-5">
      
      <h2 className="font-manrope text-3xl font-medium mb-4 mx-auto max-w-[400px]">
        Elevating Card Programs with Cutting-Edge Technology
      </h2>

      <p className="text-secondary mt-4 mx-auto text-sm max-w-sm mb-4">
        Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore
        et dolore magna aliqua.
      </p>

      <p className="text-primary text-sm mb-12 font-semibold cursor-pointer flex items-center justify-center gap-1">
        Compare all pro features <FaArrowRight className="mt-[3px]" />
      </p>

      <div className="flex flex-col lg:flex-row justify-center items-center gap-6 max-w-[1100px] mx-auto">

        <div className="bg-card-bg rounded-lg shadow-sm flex justify-center w-full max-w-[450px] h-[320px] p-5">

          <img
            src={phoneDisplay}
            alt="phone"
            className="max-h-full max-w-full object-contain translate-y-4"
          />
        </div>

        <div className="bg-card-bg rounded-lg shadow-sm flex items-center justify-center w-full max-w-[450px] h-[320px] p-6">
          
          <div className="bg-white p-4 rounded-xl border border-gray-300 text-left w-[270px] h-[180px] mx-auto">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <img src={star} alt="star" className="w-5 h-5" />
                <h4 className="text-[17px] font-semibold">Spending</h4>
              </div>

              <IoExpand className="text-gray-400 w-4 h-4 cursor-pointer" />
            </div>


            <div className="flex items-center gap-1 text-gray-500 text-[11px] mb-2 font-medium">
              <CiCreditCard1 className="text-[14px] text-secondary" />
              <p>9369 visa card</p>
            </div>

            <p className="text-[18px] font-semibold mb-2 flex items-end">
              127.14
              <span className="text-[9px] text-black font-medium ml-1 mb-[3px]">
                USD
              </span>
            </p>

            <p className="font-medium text-[9px] text-secondary mb-2 whitespace-nowrap">
              <span className="mr-1">vs Last week</span>
              <span>Last Purchased (Feb 24 19:59 UTC-5)</span>
            </p>

            <div>
              <div className="flex justify-between text-[9px] text-gray-500 mb-1 font-base">
                <span>400 USD</span>
                <span>1000 USD</span>
                <span>5000 USD</span>
              </div>

              <div className="relative w-full h-1.5 bg-gray-200 rounded-full">
                <div
                  className="absolute top-0 left-0 h-1.5 bg-primary rounded-full"
                  style={{ width: "50%" }}
                ></div>

                <div className="absolute top-0 left-1/3 h-1.5 border border-white"></div>
                <div className="absolute top-0 left-2/3 h-1.5 border border-white"></div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
