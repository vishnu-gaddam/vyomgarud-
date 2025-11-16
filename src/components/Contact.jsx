import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Contact() {
  const [sent, setSent] = useState(false);
  function submit(e) {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  }
  return (
    <section id="contact" className="py-20">
    <h2 className="text-4xl font-bold mb-12 text-center">
        <span className="bg-accent px-2 rounded text-black">Contact</span>
      </h2>
      <form
        onSubmit={submit}
        className="grid gap-5 max-w-2xl mx-auto"
      >
        <input
          className="p-3 rounded-2xl bg-[#0c0c0c] border border-gray-700 focus:border-accent transition"
          placeholder="Name" required
        />
        <input
          className="p-3 rounded-2xl bg-[#0c0c0c] border border-gray-700 focus:border-accent transition"
          placeholder="Email" type="email" required
        />
        <textarea
          className="p-3 rounded-2xl bg-[#0c0c0c] border border-gray-700 focus:border-accent transition"
          placeholder="Message" rows={5}
        />
        <motion.button
          whileHover={{ scale: 1.06, backgroundColor: "#ff7b00", color: "#000" }}
          type="submit"
          className="bg-accent text-black px-6 py-3 rounded font-bold shadow-lg focus:ring focus:ring-accent"
        >
          {sent ? "Sent ✓" : "Send Message"}
        </motion.button>
      </form>
      <AnimatePresence>
        {sent && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed bottom-10 right-10 bg-accent text-black px-4 py-2 rounded shadow z-50"
          >
            Message sent! Thank you.
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
