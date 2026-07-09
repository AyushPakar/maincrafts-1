function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 py-8 md:py-8">
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(135deg, #e0f2fe 0%, #ccfbf1 40%, #fef3c7 100%)",
        }}
      />

      <div className="absolute top-20 right-10 w-64 h-64 bg-teal-500/10 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-20 left-10 w-80 h-80 bg-coral-500/10 rounded-full blur-3xl -z-10" />

      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-4">
          Build Smarter with{" "}
          <span className="bg-gradient-to-r from-teal-600 to-teal-400 bg-clip-text text-transparent">
            MainCrafts
          </span>
        </h1>

        <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-8 leading-relaxed">
          Modern, scalable solutions crafted for the future. From idea to launch
          — we accelerate your digital presence.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button className="btn-primary px-8 py-3.5 text-base shadow-lg shadow-teal-600/30 hover:shadow-xl hover:shadow-teal-600/40">
            <span className="flex items-center gap-2">
              Apply Now
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            </span>
          </button>
          <button className="btn-outline-teal px-8 py-3.5 text-base">
            Explore
          </button>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-200/50 flex flex-wrap justify-center gap-8 md:gap-12">
          <div>
            <div className="text-2xl font-bold text-teal-600">98%</div>
            <div className="text-sm text-gray-500">Client Satisfaction</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-teal-600">500+</div>
            <div className="text-sm text-gray-500">Projects Delivered</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-teal-600">24/7</div>
            <div className="text-sm text-gray-500">Support Available</div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
