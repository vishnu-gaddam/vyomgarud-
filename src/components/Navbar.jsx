import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Capabilities", href: "#capabilities" },
  { name: "Highlights", href: "#highlights" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="w-full fixed top-0 left-0 z-50 bg-charcoal/80 backdrop-blur flex justify-center">
      <nav className="max-w-6xl w-full mx-auto px-6 py-3 flex justify-between items-center">
        {/* Logo + Label */}
        <div className="flex items-center gap-2">
          <motion.div
            className="panel w-11 h-11 rounded flex items-center justify-center bg-charcoal border-2 border-accent"
            whileHover={{ scale: 1.1, boxShadow: "0 0 10px var(--accent)" }}
            transition={{ type: "spring" }}
          >
            {/* <DroneIcon className="w-6 h-6 text-accent" /> */}
            <span className="text-accent font-bold">VG</span>
          </motion.div>
          <span className="font-bold text-lg text-white tracking-widest">VyomGarud</span>
        </div>
        {/* Desktop Nav */}
        <div className="hidden md:flex gap-4 text-sm items-center">
          {navLinks.map(link => (
            <motion.a
              key={link.name}
              href={link.href}
              className="px-3 py-2 rounded hover:text-accent relative"
              whileHover={{ scale: 1.08, color: "#ff7b00" }}
              transition={{ type: "spring", stiffness: 350 }}
            >
              {link.name}
              <motion.span
                className="absolute bottom-0 left-0 h-0.5 w-full bg-accent block"
                initial={{ opacity: 0, scaleX: 0 }}
                whileHover={{ opacity: 1, scaleX: 1 }}
                transition={{ duration: 0.2 }}
              />
            </motion.a>
          ))}
        </div>
        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-accent p-1"
          onClick={() => setIsOpen(v => !v)}
        >
          {/* Add SVG menu/cross */}
          <span className="sr-only">Toggle navigation</span>
          <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            {isOpen
              ? <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"/>
              : <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16"/>
            }
          </svg>
        </button>
      </nav>
      {/* Mobile menu with AnimatePresence */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="absolute top-full left-0 w-full md:hidden bg-charcoal/90 px-6 py-3 space-y-3"
          >
            {navLinks.map(link => (
              <a
                key={link.name}
                href={link.href}
                className="block px-3 py-2 rounded hover:bg-gray-800 hover:text-accent"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
