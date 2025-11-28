import React from "react";
import globe from "../assets/globe.png";
import key from "../assets/key.png";
import lock from "../assets/lock.png";
import { FaArrowRight } from "react-icons/fa6";

const Features = () => {
  const features = [
    {
      img: globe,
      title: "Globally Accepted",
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod",
    },
    {
      img: key,
      title: "Biometric Integrated",
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod",
    },
    {
      img: lock,
      title: "Fully Secured",
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod",
    },
  ];

  return (
    <section className="pt-14 pb-6 px-6 sm:px-12 lg:px-32 xl:px-38 text-center">

      <h2 className="font-manrope text-3xl font-medium mb-4 mx-auto max-w-[400px]">
        Elevating Card Programs with Cutting-Edge Technology
      </h2>

  
      <p className="text-secondary mt-4 mx-auto max-w-[16rem] sm:max-w-sm md:max-w-xs lg:max-w-sm text-sm mb-4">
        Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore
        et dolore magna aliqua.
      </p>


      <p className="text-primary text-sm mb-10 font-semibold cursor-pointer flex items-center justify-center gap-1">
        Compare all pro features <FaArrowRight className="mt-[3px]" />
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-5xl mx-auto justify-items-center">
        {features.map((f, index) => (
          <div
            key={index}
            className="flex flex-col items-center text-center p-6 md:p-8 rounded-2xl bg-transparent"
          >
      
            <div className="flex items-center justify-center rounded-full bg-bg-light h-12 w-12 mb-4">
              <img src={f.img} alt={f.title} className="h-6 w-6" />
            </div>

            <h4 className="font-semibold text-base mb-2 text-Neutral-50">{f.title}</h4>

            <p className="text-secondary text-sm leading-snug max-w-[250px] lg:max-w-[300px] text-center mx-auto">
              {f.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;
