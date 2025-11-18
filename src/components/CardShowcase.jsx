import React from "react";
import phoneDisplay from "../assets/phone-display.png";
import star from "../assets/star.png";
import { FaArrowRight } from "react-icons/fa6";
import { CiCreditCard1 } from "react-icons/ci";
import { IoExpand } from "react-icons/io5";

export default function CardShowcase() {
  const BOX_HEIGHT_CLASS = "h-auto";
  const BOX_WIDTH_CLASS = "md:w-[480px]";

  return (
    <section className="text-center py-[10px] px-5">
      <h2 className="font-manrope text-3xl font-medium mb-4 mx-auto max-w-[400px]">
        Elevating Card Programs with Cutting-Edge Technology
      </h2>

      <p className="text-secondary mt-4 mx-auto text-sm max-w-[16rem] sm:max-w-sm md:max-w-xs lg:max-w-sm mb-4 mx-auto text-sm mb-4">
        Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore
        et dolore magna aliqua.
      </p>

      <p className="text-primary text-sm mb-12 font-semibold cursor-pointer flex items-center justify-center gap-1">
        Compare all pro features <FaArrowRight className="mt-[3px]" />
      </p>

 <div className="flex flex-col lg:flex-row justify-center items-center gap-[30px] max-w-[1200px] mx-auto">



        <div
          className={`bg-card-bg w-full ${BOX_WIDTH_CLASS} ${BOX_HEIGHT_CLASS} px-9 rounded-lg flex justify-center items-end shadow-sm`}
        >
          <img src={phoneDisplay} alt="phone" className="max-w-full h-auto" />
        </div>

        <div
          className={`bg-card-bg w-full ${BOX_WIDTH_CLASS} ${BOX_HEIGHT_CLASS} p-10 rounded-lg shadow-sm flex items-start`}
        >

          <div className="bg-white p-6 rounded-xl border border-gray-300 text-left w-full">

            <div className="flex items-center justify-between mb-3">
   
              <div className="flex items-center gap-2">
                <img src={star} alt="star" className="w-6 h-6" />
                <h4 className="text-[20px] font-semibold">
                  Spending
                </h4>
              </div>

  
              <IoExpand className="text-gray-400 w-5 h-5 cursor-pointer" />
            </div>

            <div className="flex items-center gap-1 text-gray-500 text-sm mb-4 font-medium">
              <CiCreditCard1 className="text-[16px] text-secondary" />
              <p>9369 visa card</p>
            </div>

            <p className="text-2xl font-semibold mb-2 flex items-end">
              127.14
              <span className="text-xs text-black font-medium ml-2 mb-2">
                USD
              </span>
            </p>

            <p className="font-medium text-[10px] text-secondary mb-5 whitespace-nowrap">
              <span className="mr-2">vs Last week</span>
              <span>Last Purchased  (Feb 24 19:59 UTC-5)</span>
            </p>

          <div>
            <div className="flex justify-between text-xs sm:text-sm text-gray-500 mb-1 font-base">
              <span>400 USD</span>
              <span>1000 USD</span>
              <span>5000 USD</span>
            </div>

            <div className="relative w-full h-2 bg-gray-200 rounded-full">

              <div className="absolute top-0 left-0 h-2 bg-primary rounded-full" style={{ width: "50%" }}></div>

              <div className="absolute top-0 left-1/3 h-2 border-2 border-white"></div>
              <div className="absolute top-0 left-2/3 h-2 border-2 border-white"></div>
            </div>
          </div>



          </div>
        </div>

      </div>
    </section>
  );
}
