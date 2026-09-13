import { motion } from 'framer-motion';
import { CalendarDays, Users, MapPin } from 'lucide-react';

function TourBooking({ tour }) {
  return (
    <section id="booking" className="bg-primary py-24">
      <div className="mx-auto max-w-5xl px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-secondary relative overflow-hidden rounded-[40px] p-10 shadow-2xl md:p-16"
        >
          {/* Decorative blur */}
          <div className="bg-tertiary/20 absolute -top-20 -right-20 h-60 w-60 rounded-full blur-3xl" />

          <div className="relative z-10 grid gap-10 md:grid-cols-2 md:items-center">
            {/* Text */}
            <div>
              <p className="text-tertiary mb-4 tracking-[0.3em] uppercase">Ready for Adventure?</p>

              <h2 className="text-primary text-4xl font-bold md:text-5xl">Book {tour.name}</h2>

              <p className="text-primary/70 mt-6 text-lg">
                Create unforgettable memories with an amazing experience designed for adventure
                lovers.
              </p>

              <button className="bg-tertiary text-primary hover:bg-tertiary/80 mt-8 rounded-full px-10 py-4 text-lg font-semibold transition">
                Book This Tour
              </button>
            </div>

            {/* Details */}
            <div className="space-y-5">
              <div className="bg-primary/10 flex items-center gap-4 rounded-2xl p-5 backdrop-blur">
                <CalendarDays className="text-tertiary h-7 w-7" />

                <div>
                  <p className="text-primary/60 text-sm">Duration</p>

                  <p className="text-primary font-semibold">{tour.duration} Days</p>
                </div>
              </div>

              <div className="bg-primary/10 flex items-center gap-4 rounded-2xl p-5 backdrop-blur">
                <Users className="text-tertiary h-7 w-7" />

                <div>
                  <p className="text-primary/60 text-sm">Group Size</p>

                  <p className="text-primary font-semibold">Up to {tour.maxGroupSize} people</p>
                </div>
              </div>

              <div className="bg-primary/10 flex items-center gap-4 rounded-2xl p-5 backdrop-blur">
                <MapPin className="text-tertiary h-7 w-7" />

                <div>
                  <p className="text-primary/60 text-sm">Starting Point</p>

                  <p className="text-primary font-semibold">{tour.startLocation.description}</p>
                </div>
              </div>

              <div className="mt-6">
                <p className="text-primary/60">Starting from</p>

                <p className="text-tertiary text-4xl font-bold">${tour.price}</p>

                <p className="text-primary/60">per person</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default TourBooking;
