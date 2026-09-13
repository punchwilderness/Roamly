import { Clock3, Users, DollarSign, MapPin, CalendarDays, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { fadeUp, staggerContainer } from '../../utils/animations';

function TourOverview({ tour }) {
  const stats = [
    {
      icon: Star,
      label: 'Rating',
      value: `${tour.ratingsAverage} (${tour.ratingsQuantity})`,
    },
    {
      icon: Clock3,
      label: 'Duration',
      value: `${tour.duration} Days`,
    },
    {
      icon: Users,
      label: 'Group Size',
      value: `${tour.maxGroupSize} People`,
    },
    {
      icon: DollarSign,
      label: 'Price',
      value: `$${tour.price}/person`,
    },
    {
      icon: MapPin,
      label: 'Location',
      value: tour.startLocation.description,
    },
    {
      icon: CalendarDays,
      label: 'Starts',
      value: `${tour.startDates.length} Dates`,
    },
  ];

  return (
    <section className="bg-primary relative mt-24 pb-24">
      <div className="mb-16 text-center">
        <p className="text-tertiary mb-3 tracking-[0.3em] uppercase">Tour Overview</p>

        <h2 className="text-secondary text-4xl font-bold">Everything You Need to Know</h2>
      </div>
      <div className="mx-auto max-w-7xl px-6">
        <div className="bg-primary border-secondary/10 relative z-20 rounded-4xl border p-10 shadow-2xl md:p-12">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid gap-10 md:grid-cols-2 lg:grid-cols-3"
          >
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <motion.div
                  key={stat.label}
                  variants={fadeUp}
                  className="group hover:bg-secondary/5 flex flex-col items-center rounded-2xl p-6 text-center transition-all duration-300"
                >
                  <div className="bg-tertiary/10 mb-5 flex h-16 w-16 items-center justify-center rounded-full">
                    <Icon className="text-tertiary h-8 w-8" />
                  </div>

                  <p>{stat.label}</p>

                  <h3>{stat.value}</h3>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default TourOverview;
