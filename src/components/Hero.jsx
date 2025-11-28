import React from "react";
import Mesh from "../assets/Mesh.png";
import { FaArrowRight } from "react-icons/fa6";

const Hero = () => {
  return (
    <section
      className="text-center pt-14 pb-8 md:px-20 bg-white bg-cover bg-center"  
    >
          <div
          className="mx-auto w-full max-w-xl bg-center bg-contain bg-no-repeat pb-0 pt-0 py-20 rounded-2xl"
          style={{
            backgroundImage: `url(${Mesh})`,
            backgroundSize: "auto 310px", 
          }}
        >
              <h4 className="text-primary tracking-wide mb-3 font-semibold text-sm">
                Seamless experience
              </h4>

              <h1 className="leading-tight font-manrope text-[40px] sm:text-[40px] md:text-6xl lg:text-5xl font-medium mx-auto max-w-xl sm:max-w-xl">
                Unleashing the Next Generation of Card Solutions
              </h1>

              <p className="text-secondary mt-4 mx-auto text-sm max-w-[14rem] sm:max-w-sm md:max-w-xs lg:max-w-sm">
                consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore
                et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
              </p>

              <button className="mt-8 bg-primary text-white px-4 py-3 rounded-lg md:text-sm
              hover:bg-bt-hover transition flex items-center justify-center gap-2 mx-auto 
              w-full md:w-auto max-w-xs">
                Unlock your Card <FaArrowRight />
              </button>

              <p className="mt-2 mb-2 text-xs text-secondary">*No credit card required</p>
          </div>
          </section>
        );
      };

export default Hero;
