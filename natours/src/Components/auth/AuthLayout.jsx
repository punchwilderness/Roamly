function AuthLayout({ children }) {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      {/* Background */}
      <img
        src="/img/hero.jpg"
        alt="Adventure"
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Overlay */}
      <div className="bg-secondary/70 absolute inset-0" />

      {/* Card */}
      <div className="relative z-10 w-full max-w-md rounded-3xl border border-white/20 bg-white/10 p-8 shadow-2xl backdrop-blur-xl">
        <div className="mb-8 text-center">
          <h1 className="text-primary text-4xl font-bold">Roamly</h1>

          <p className="text-primary/70 mt-2">Your next adventure starts here</p>
        </div>

        {children}
      </div>
    </section>
  );
}

export default AuthLayout;
