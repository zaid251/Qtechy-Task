import React from "react";
import wise from "../assets/wise.png";
import profile from "../assets/profile.png";
import rating from "../assets/Rating.png";

export default function Testimonial() {
  return (
    <section className="text-center py-5 px-6 md:px-20">
      <img src={wise} alt="Wise" className="mx-auto mb-6 h-4" />
      <h3 className=" font-manrope lg:text-2xl md:text-3xl mx-auto font-medium mb-9 max-w-xs sm:max-w-sm md:max-w-[36rem] lg:max-w-[36rem]">
        I had the pleasure of experiencing the next generation of card solutions with this incredible product. It's refreshing to see such innovation in the financial industry.
      </h3>
      <img src={profile} alt="profile" className="mx-auto h-12 w-12 rounded-full mb-2" />
      <h4 className="font-semibold text-sm">Nick Babich</h4>
      <p className="text-secondary text-xs">Lead Designer</p>
      <img src={rating} alt="rating" className="mx-auto mt-3 h-4" />
    </section>
  );
}
