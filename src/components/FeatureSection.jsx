function FeatureSection({ id, tag, headline, stats, children }) {
  return (
    <div id={id} className="text-center mt-40 px-4 md:px-6">
      <h1 className="text-sm uppercase tracking-widest text-cyan-400 mb-4">
        {tag}
      </h1>

      <p className="text-3xl md:text-5xl leading-tight mb-10 max-w-4xl mx-auto">
        {headline}
      </p>

      <div className="w-full max-w-[1200px] mx-auto border  cyan-500/10 bg-slate-900/70 rounded-2xl overflow-hidden">
        <div className="flex gap-8 md:gap-24 justify-center items-center bg-white/5 min-h-[110px] px-4 py-4">
          {stats.map((stat) => (
            <div key={stat.label}>
              <h2 className="text-xl md:text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">{stat.value}</h2>
              <p className="text-slate-400">{stat.label}</p>
            </div>
          ))}
        </div>

        {children}
      </div>
    </div>
  );
}
export default FeatureSection;
