function FeatureSection({ tag, headline, stats, children }) {
  return (
    <div className="text-center mt-40">
      <h1 className="text-sm uppercase tracking-widest text-gray-500 mb-4">
        {tag}
      </h1>

      <p className="text-3xl md:text-5xl leading-tight mb-10 max-w-4xl mx-auto">
        {headline}
      </p>

      <div className="w-full max-w-[1200px] px-6 md:px-10 h-auto mx-auto border border-gray-200 shadow-xl bg-white rounded-2xl overflow-hidden">
        <div className="flex gap-8 md:gap-24 justify-center items-center bg-gray-50 h-[110px]">
          {stats.map((stat) => (
            <div key={stat.label}>
              <h2 className="text-xl md:text-3xl font-bold">{stat.value}</h2>
              <p>{stat.label}</p>
            </div>
          ))}
        </div>

        {children}
      </div>
    </div>
  );
}
export default FeatureSection;