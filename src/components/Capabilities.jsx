// src/components/Capabilities.jsx
import { motion } from "framer-motion";

const items = [
  {
    title: "Autonomous UAV Platform",
    desc: "Long-range, high-endurance drones with AI autopilot and robust redundancy.",
    img: "/cap1.png",
  },
  {
    title: "Real-Time Aerial Intelligence",
    desc: "High-resolution sensors, live analytics, mapping and tactical surveillance.",
    img: "/cap2.png",
  },
  {
    title: "Mission Control Software",
    desc: "Modern command interface for mission planning, telemetry and fleet coordination.",
    img: "/cap3.png",
  },
  {
    title: "Custom Engineering",
    desc: "Tailored UAV frames, payload integrations and enterprise-grade solutions.",
    img: "/cap4.png",
  },
  {
    title: "Secure Data Link",
    desc: "Encrypted, anti-jam communication protocols for mission-critical operations in contested environments.",
    img: "/cap5.png",
  },
  {
    title: "Rapid Deployment Systems",
    desc: "Field-ready kits with autonomous launch, recovery and diagnostics for immediate operational use.",
    img: "/cap6.png",
  },
];

export default function Capabilities() {
  return (
    <section id="capabilities" className="py-28 overflow-hidden">
      {/* Centered, Enlarged Heading */}
    <h2 className="text-4xl font-bold mb-12 text-center">
        <span className="bg-accent px-2 rounded text-black">Capabilities</span>
      </h2>

      {/* 3-per-row grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto px-4">
        {items.map((cap, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            whileHover={{ y: -12 }}
            viewport={{ once: true }}
            className="group"
          >
            <div className="bg-gradient-to-b from-[#111] to-[#0d0d0d] border border-[#222] rounded-xl p-6 flex flex-col justify-between min-h-[400px] backdrop-blur-sm transition-all duration-300 hover:border-accent/50">
              {/* Enlarged Image: 200x200px */}
              <div className="mb-6 flex justify-center">
                <motion.div
                  className="relative"
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <img
                    src={cap.img}
                    alt={cap.title}
                    className="object-contain drop-shadow-xl"
                    style={{
                      width: "400px",
                      height: "400px",
                      filter: "drop-shadow(0 10px 30px rgba(0,0,0,0.6)) drop-shadow(0 0 15px rgba(255,123,0,0.1))",
                    }}
                    loading="lazy"
                  />
                  <div className="absolute -top-1 -right-1 w-2.5 h-2.5 border-r-2 border-t-2 border-accent/50"></div>
                </motion.div>
              </div>

              {/* Title */}
              <h3 className="text-white font-bold text-xl text-center mb-3 group-hover:text-accent transition-colors line-clamp-2 px-2">
                {cap.title}
              </h3>

              {/* Description */}
              <p className="text-gray-400 text-sm leading-relaxed text-center line-clamp-3 px-2">
                {cap.desc}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}