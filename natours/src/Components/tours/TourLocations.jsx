function TourLocations({ tour }) {
  return (
    <section className="bg-primary py-24">
      <div className="mx-auto max-w-7xl px-6">
        {/* Heading */}
        <div className="mb-16 text-center">
          <p className="text-tertiary mb-3 tracking-[0.3em] uppercase">Journey</p>

          <h2 className="text-secondary text-4xl font-bold">Tour Itinerary</h2>
        </div>

        {/* Timeline */}
        <div className="relative mx-auto max-w-4xl">
          {/* Vertical Line */}
          <div className="bg-tertiary/40 absolute top-0 left-6 h-full w-px" />

          <div className="space-y-12">
            {tour.locations.map((location) => (
              <div key={location.day} className="relative flex gap-8">
                {/* Day Circle */}
                <div className="bg-tertiary text-primary relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full font-bold">
                  {location.day}
                </div>

                {/* Content */}
                <div>
                  <h3 className="text-secondary text-2xl font-bold">Day {location.day}</h3>

                  <p className="text-secondary/70 mt-2 text-lg">{location.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default TourLocations;
