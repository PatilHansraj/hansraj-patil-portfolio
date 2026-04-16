import { useEffect, useState } from "react";
import { motion, useSpring } from "framer-motion";

export default function CursorGlow() {
  const [mousePosition, setMousePosition] = useState({
    x: -100,
    y: -100,
  });

  const springX = useSpring(-100, { stiffness: 50, damping: 20 });
  const springY = useSpring(-100, { stiffness: 50, damping: 20 });

  useEffect(() => {
    const updateMousePosition = (e) => {
      springX.set(e.clientX);
      springY.set(e.clientY);
    };

    window.addEventListener("mousemove", updateMousePosition);
    return () => window.removeEventListener("mousemove", updateMousePosition);
  }, [springX, springY]);

  return (
    <motion.div
      className="fixed top-0 left-0 w-[400px] h-[400px] rounded-full pointer-events-none z-0 blur-[120px] opacity-[0.07] bg-white mix-blend-overlay"
      style={{
        x: springX,
        y: springY,
        translateX: "-50%",
        translateY: "-50%",
      }}
    />
  );
}
