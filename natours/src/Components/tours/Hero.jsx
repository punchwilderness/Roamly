function Hero({ image, tag, title, description, children }) {
  return (
    <section className="relative flex min-h-screen w-full items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="h-full w-full scale-105 object-cover object-center blur-[2px]"
        />
      </div>

      {/* Dark Gradient Overlay */}
      <div className="bg-secondary/60 absolute inset-0" />

      {/* Content */}
      <div className="text-primary relative z-10 max-w-4xl px-6 text-center">
        <p className="text-accent mb-6 font-semibold tracking-[0.4em] uppercase">{tag}</p>

        <h1 className="text-5xl font-bold uppercase md:text-7xl">{title}</h1>

        <p className="text-primary/90 mt-6 text-lg md:text-2xl">{description}</p>

        {children && <div className="mt-6">{children}</div>}
      </div>
    </section>
  );
}

export default Hero;
