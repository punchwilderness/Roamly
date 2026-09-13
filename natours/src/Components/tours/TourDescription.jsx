function TourDescription({ tour }) {
  return (
    <section className="bg-primary py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-2">
        {/* Text */}
        <div>
          <p className="text-tertiary mb-3 tracking-[0.3em] uppercase">About The Tour</p>

          <h2 className="text-secondary mb-6 text-4xl font-bold">{tour.name}</h2>

          <p className="text-secondary/70 leading-relaxed">{tour.description}</p>
        </div>

        {/* Highlights */}
        <div>
          <h3 className="text-secondary mb-6 text-2xl font-bold">Tour Highlights</h3>

          <ul className="space-y-4">
            {tour.summary.split('.').map(
              (item, index) =>
                item && (
                  <li key={index} className="text-secondary/80 flex gap-3">
                    <span className="text-tertiary">✓</span>

                    {item}
                  </li>
                ),
            )}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default TourDescription;
