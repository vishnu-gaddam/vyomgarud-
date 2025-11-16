import { motion } from "framer-motion";
const list = [
  {
    title: "Military-Grade Reliability",
    desc: "Rugged hardware, redundant systems & field-proven endurance.",
  },
  {
    title: "AI-Powered Autonomy",
    desc: "Autonomous navigation, perception & mission intelligence.",
  },
  {
    title: "Rugged & Field-Ready",
    desc: "Rapid deployment, all-terrain operability & easy maintenance.",
  },
];
export default function Highlights() {
  return (
    <section id="highlights" className="py-20">
    <h2 className="text-4xl font-bold mb-12 text-center">

        <span className="bg-accent/80 text-black px-2 rounded">Highlights</span>
      </h2>
      <div className="grid md:grid-cols-3 gap-8">
        {list.map((item, i) => (
          <motion.div
            key={i}
            className="panel p-6 rounded-lg shadow hover:shadow-accent/30 cursor-default"
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: i * 0.19 }}
            whileHover={{ scale: 1.04 }}
          >
            <h3 className="font-semibold text-accent">{item.title}</h3>
            <p className="mt-2 text-gray-300 text-sm">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
