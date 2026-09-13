import { motion } from 'framer-motion';

function TourGallery({ tour }) {
  return (
    <section className="bg-primary py-24">
      <div className="mx-auto max-w-7xl px-6">
        {/* Heading */}
        <div className="mb-16 text-center">
          <p className="text-tertiary mb-3 tracking-[0.3em] uppercase">Explore</p>

          <h2 className="text-secondary text-4xl font-bold">Tour Gallery</h2>
        </div>

        {/* Gallery */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {tour.images.map((image) => (
            <motion.div
              key={image}
              className="group h-80 overflow-hidden rounded-3xl"
              whileHover={{ scale: 1.03 }}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <img
                src={`https://roamly-backend-brown.vercel.app/img/tours/${image}`}
                alt={tour.name}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TourGallery;
