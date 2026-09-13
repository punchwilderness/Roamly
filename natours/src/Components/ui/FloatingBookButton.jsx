import { CalendarCheck } from 'lucide-react';
import { motion } from 'framer-motion';

function FloatingBookButton() {
  const scrollToBooking = () => {
    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.button
      onClick={scrollToBooking}
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-tertiary text-primary fixed right-6 bottom-6 z-50 flex items-center gap-3 rounded-full px-6 py-4 font-semibold shadow-2xl transition hover:scale-105 md:hidden"
    >
      <CalendarCheck size={22} />
      Book Now
    </motion.button>
  );
}

export default FloatingBookButton;
