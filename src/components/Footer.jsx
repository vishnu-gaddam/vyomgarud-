import { motion } from "framer-motion";
export default function Footer() {
  return (
    <motion.footer
      className="border-t border-white/10 py-10 mt-10"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
    >
      <div className="max-w-6xl mx-auto px-6 flex justify-between items-center text-sm text-gray-400">
        <span>
          © {new Date().getFullYear()} VyomGarud — <span className="text-accent">All Rights Reserved</span>
        </span>
        <span className="text-accent">Built for Internship Assignment</span>
      </div>
    </motion.footer>
  );
}
