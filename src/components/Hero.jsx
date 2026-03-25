import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import hero from "../assets/hero.png";
import hero2 from "../assets/laddu.png";
import hero3 from "../assets/murukku.png";
import hero4 from "../assets/pal.png";

const slides = [
  {
    id: 1,
    title: "The Taste of Tradition",
    subtitle: "ESTABLISHED 1988",
    description: "Experience authentic flavors passed down through generations, crafted with premium ingredients.",
    button: "Explore Collection",
    image: hero,
  },
  {
    id: 2,
    title: "Special Ghee Mysore Pak",
    subtitle: "SIGNATURE DELICACY",
    description: "Indulge in our melt-in-your-mouth Mysore Pak, prepared with pure highland ghee.",
    button: "Order Now",
    image: hero2,
  },
  {
    id: 3,
    title: "Handcrafted Laddus",
    subtitle: "FESTIVE FAVORITES",
    description: "Traditional golden spheres made with premium gram flour and aromatic cardamom.",
    button: "View Sweets",
    image: hero3,
  },
  {
    id: 4,
    title: "Crunchy Savouries",
    subtitle: "PERFECT TEA-TIME",
    description: "Our signature Murukku and snacks, prepared with authentic South Indian spices.",
    button: "Shop Snacks",
    image: hero4,
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const slideNext = useCallback(() => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % slides.length);
  }, []);

  const slidePrev = () => {
    setDirection(-1);
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(slideNext, 5000);
    return () => clearInterval(interval);
  }, [slideNext, isPaused]);

  const sliderVariants = {
    enter: (direction) => ({
      x: direction > 0 ? "20%" : "-20%",
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
    exit: (direction) => ({
      x: direction < 0 ? "20%" : "-20%",
      opacity: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    }),
  };

  const textVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: (i) => ({
      y: 0,
      opacity: 1,
      transition: { delay: 0.2 + i * 0.1, duration: 0.7, ease: "easeOut" },
    }),
  };

  return (
    <div 
      className="relative mx-auto mt-4 h-[420px] md:h-[520px] w-[96%] max-w-[1300px] overflow-hidden rounded-[1.5rem] shadow-xl bg-neutral-900"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <AnimatePresence initial={false} custom={direction} mode="wait">
        <motion.div
          key={current}
          custom={direction}
          variants={sliderVariants}
          initial="enter"
          animate="center"
          exit="exit"
          className="absolute inset-0 w-full h-full"
        >
          {/* IMAGE WITH SLIGHT ZOOM */}
          <motion.img
            src={slides[current].image}
            alt="Hero"
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 5 }}
            className="w-full h-full object-cover"
          />

          {/* GRADIENT OVERLAYS (One for side, one for bottom) */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/20 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

          {/* TEXT CONTENT */}
          <div className="absolute inset-0 flex flex-col justify-center px-10 md:px-16 lg:px-24">
            <motion.span
              custom={0}
              variants={textVariants}
              initial="hidden"
              animate="visible"
              className="text-amber-400 font-bold tracking-[0.3em] text-[10px] md:text-xs mb-3"
            >
              {slides[current].subtitle}
            </motion.span>

            <motion.h1
              custom={1}
              variants={textVariants}
              initial="hidden"
              animate="visible"
              className="text-3xl md:text-5xl lg:text-6xl font-serif text-white max-w-xl leading-tight"
            >
              {slides[current].title}
            </motion.h1>

            <motion.p
              custom={2}
              variants={textVariants}
              initial="hidden"
              animate="visible"
              className="mt-4 text-gray-300 text-sm md:text-base max-w-md leading-relaxed opacity-90"
            >
              {slides[current].description}
            </motion.p>

            <motion.div
              custom={3}
              variants={textVariants}
              initial="hidden"
              animate="visible"
              className="mt-8"
            >
              <button className="group flex items-center gap-2 bg-white text-black px-6 py-3 rounded-full font-semibold text-sm hover:bg-amber-400 transition-all duration-300">
                {slides[current].button}
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* REFINED NAVIGATION */}
      <div className="absolute bottom-8 right-8 z-20 flex gap-3">
        <button
          onClick={slidePrev}
          className="p-3 rounded-full border border-white/10 bg-black/20 backdrop-blur-sm text-white hover:bg-white hover:text-black transition-all"
        >
          <ChevronLeft size={18} />
        </button>
        <button
          onClick={slideNext}
          className="p-3 rounded-full border border-white/10 bg-black/20 backdrop-blur-sm text-white hover:bg-white hover:text-black transition-all"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      {/* SLIM PROGRESS INDICATORS */}
      <div className="absolute bottom-8 left-10 z-20 flex gap-2 items-center">
        {slides.map((_, index) => (
          <div
            key={index}
            onClick={() => {
              setDirection(index > current ? 1 : -1);
              setCurrent(index);
            }}
            className="relative h-[2px] w-8 cursor-pointer bg-white/20 overflow-hidden rounded-full"
          >
            {current === index && (
              <motion.div
                layoutId="active-bar"
                className="absolute inset-0 bg-amber-400"
                initial={{ x: "-100%" }}
                animate={{ x: 0 }}
                transition={{ duration: 5, ease: "linear" }}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}