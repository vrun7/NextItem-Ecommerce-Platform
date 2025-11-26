import { motion } from "framer-motion";

export default function FireworkPop({ trigger }) {
  if (!trigger) return null;

  const sparks = Array.from({ length: 8 });

  return (
    <div className="absolute inset-0 pointer-events-none">
      {sparks.map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 1, scale: 1, x: 0, y: 0 }}
          animate={{
            opacity: 0,
            scale: 0.4,
            x: 40 * Math.cos((i * 45 * Math.PI) / 180),
            y: 40 * Math.sin((i * 45 * Math.PI) / 180),
          }}
          transition={{ duration: 0.6 }}
          className="w-2 h-2 bg-pink-500 rounded-full absolute top-1/2 left-1/2"
        />
      ))}
    </div>
  );
}
