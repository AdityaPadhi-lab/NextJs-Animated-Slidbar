import React from "react";
import { motion } from "framer-motion";
import Head from "next/head";

import {
  IoGlobeOutline,
  IoSearchOutline,
  IoPersonOutline,
  IoArrowForwardOutline
} from "react-icons/io5";

function Header() {
  const [active, setActive] = React.useState(0);

  return (
    <div className="absolute mt-5 flex w-full flex-wrap items-center justify-between gap-2 px-5 text-xs font-medium uppercase opacity-90 md:px-10">

      <Head>
        <title>Cool Project</title>
      </Head>

      <div className="flex items-center gap-2 font-medium tracking-[4px]">
        <IoGlobeOutline className="text-xl" />
        Trust me
      </div>

      <ul className="flex flex-wrap items-center gap-3 text-[11px] md:gap-10">
        {menus.map((menu, index) => (
          <motion.li
            layout
            key={index}
            onClick={() => setActive(index)}
            className={`${
              active === index ? "border-b-2 border-b-yellow-500" : ""
            } inline-block cursor-pointer transition duration-300 hover:border-b-2 hover:text-white`}
          >
            {menu}
          </motion.li>
        ))}

        <div className="flex items-center gap-6">
          <IoSearchOutline className="text-lg cursor-pointer" />
          <IoPersonOutline className="text-lg cursor-pointer" />
        </div>

      </ul>

    </div>
  );
}

export default Header;

const menus = [
  "Home",
  "Holdidays",
  "Destinations",
  "Flights",
  "Offers",
  "Contacts",
];
