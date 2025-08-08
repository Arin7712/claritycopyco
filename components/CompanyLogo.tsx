'use client'
import { logos } from "@/constants";
import Image from "next/image";
import React from "react";
import { motion } from 'framer-motion';

const CompanyLogo = () => {
  return (
    <div className="flex flex-col justify-center items-center pt-[6rem] gap-6">
      <div>
        <p>Trusted by leading brands worldwide:</p>
      </div>
      <div className="md:w-[40%] logo-scroll-wrapper ">
        <motion.div
          className="logo-scroll"
          animate={{
            x: ["0%", "-50%"],
          }}
          transition={{
            repeat: Infinity,
            repeatType: "loop",
            duration: 20,
            ease: "linear",
          }}
        >
          {/* Duplicate logos for seamless loop */}
          {logos.map((logo, index) => (
            <img
              key={index}
              src={logo.img}
              alt={`logo-${index}`}
              className="logo-image"
            />
          ))}
          {logos.map((logo, index) => (
            <img
              key={index + logos.length}
              src={logo.img}
              alt={`logo-duplicate-${index}`}
              className="logo-image"
            />
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default CompanyLogo;
