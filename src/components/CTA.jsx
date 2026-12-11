function CTA() {
  return (
    <div className="text-center mt-40 py-16 md:py-32">
      <h1 className="text-3xl md:text-6xl font-semibold mb-6">
        Ready to transform customer support?
      </h1>

      <p className="text-base md:text-xl text-slate-400 mb-10">
        Join thousands of teams using Gravity.
      </p>

      <div className="flex justify-center gap-6">
        <button className="bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-medium px-6 py-3 rounded-full hover:opacity-90 transition">
          Get Started
        </button>

        <button className="border border-white/20 px-6 py-3 rounded-full hover:bg-white/10 transition">
          Book Demo
        </button>
      </div>
    </div>
  );
}
export default CTA;
