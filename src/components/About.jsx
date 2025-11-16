import { motion } from "framer-motion";

export default function About() {
  return (
    <motion.section
      id="about"
      className="py-20 text-center"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
    >
      <div className="flex flex-col items-center mb-4">
        <span className="bg-accent text-black py-1 px-3 rounded-full font-mono text-2xl mb-4">OUR MISSION</span>
        <h2 className="text-3xl font-bold">About VyomGarud</h2>
      </div>
      <p className="max-w-3xl mx-auto mt-5 text-gray-300 font-medium text-lg">
        <span className="font-bold text-accent">VyomGarud</span> develops next-generation UAV platforms, uniting advanced autonomy, rugged engineering, and precision guidance.  
        Our mission: deliver <span className="text-orange-400 font-semibold">mission-ready drones</span> for defence, industry & critical response, enabling new frontiers in aerial intelligence.
      </p>
    </motion.section>
  );
}
