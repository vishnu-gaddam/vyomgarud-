import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="min-h-screen bg-gradient-hero flex items-center pt-28 w-full">
      {/* Full-width container with NO horizontal padding */}
      <div className="w-full max-w-full mx-auto grid md:grid-cols-2 items-center">
        
        {/* Left: Headline + CTA — constrained for readability */}
        <motion.div
          className="space-y-7 px-6 md:px-16 lg:px-24"
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold text-white drop-shadow-lg mb-4 leading-tight">
            <span className="text-accent">Vyom</span>Garud
          </h1>
          <motion.p
            className="text-base md:text-xl text-gray-300 mb-8 max-w-lg"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            Precision Autonomous UAV Systems <br/>
            <span className="font-semibold text-accent">For Real-World Missions</span>
          </motion.p>
          <motion.a
            href="#capabilities"
            whileHover={{ scale: 1.07, boxShadow: "0 0 18px var(--accent)" }}
            className="inline-block bg-accent text-black px-7 py-4 rounded font-semibold shadow-lg tracking-wide hover:bg-orange-400 transition"
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ repeat: Infinity, repeatType: "mirror", duration: 2 }}
          >
            Explore Capabilities
          </motion.a>
        </motion.div>

        {/* Right: Drone — full-height, edge-to-edge on large screens */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2 }}
          whileHover={{ y: -10, scale: 1.03 }}
          className="flex justify-center px-6 md:px-16 lg:px-24"
        >
          <img 
            src="/drone.png" 
            alt="VyomGarud Tactical Drone" 
            className="w-full max-w-md md:max-w-none object-contain drop-shadow-2xl"
          />
        </motion.div>
      </div>
    </section>
  );
}