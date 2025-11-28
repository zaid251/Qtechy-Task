import React from "react";
import nuxt from "../assets/nuxt.png";
import miro from "../assets/miro.png";
import lottiefiles from "../assets/lottiefiles.png";
import wise from "../assets/wise.png";
import dribble from "../assets/dribble.png";
import kinsta from "../assets/kinsta.png";
import angellist from "../assets/angellist.png";
import behance from "../assets/behance.png";

export default function Logos() {
  const logos = [nuxt, miro, lottiefiles, wise, dribble, kinsta, angellist, behance];
  return (
    <div className="flex flex-wrap justify-center items-center gap-6 md:gap-12 px-6 md:px-20 bg-white">
      {logos.map((src, i) => (
        <img key={i} src={src} alt={`brand-${i}`} className="h-[20px] w-[73px] object-contain" />
      ))}
    </div>
  );
}
