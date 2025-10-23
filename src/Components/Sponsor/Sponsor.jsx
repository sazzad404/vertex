import React from "react";
import { motion } from "framer-motion";

const sponsors = [
  "https://cdn.rareblocks.xyz/collection/clarity/images/brands/1/logo-vertex.svg",
  "https://cdn.rareblocks.xyz/collection/clarity/images/brands/1/logo-squarestone.svg",
  "https://cdn.rareblocks.xyz/collection/clarity/images/brands/1/logo-martino.svg",
  "https://cdn.rareblocks.xyz/collection/clarity/images/brands/1/logo-waverio.svg",
];

const SponsorMarquee = () => {
  return (
    <div className="w-full py-16  flex flex-col items-center">
      <h2 className="text-3xl font-bold mb-10 text-gray-800">
        Our Trusted Sponsors
      </h2>
      <div className="flex flex-wrap justify-center gap-16">
        {sponsors.map((src, index) => (
          <motion.div
            key={index}
            className="w-32"
            animate={{
              y: ["0%", "-10%", "0%"],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 3 + index,
              repeat: Infinity,
              repeatType: "mirror",
              ease: "easeInOut",
            }}
            whileHover={{ scale: 1.2, y: -15 }}
          >
            <img src={src} alt={`sponsor-${index}`} className="w-full object-contain" />
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default SponsorMarquee;
