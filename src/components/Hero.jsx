function Hero() {
    return(
        <div className="px-6 md:px-32 pt-32 md:pt-56 max-w-4xl">
          <h1 className="text-4xl md:text-7xl mb-4 text-white font-semibold">
            AI-powered customer support.
          </h1>

          <h2 className="text-4xl md:text-7xl text-white font-semibold">
            Built for modern teams.
          </h2>

          <button className="mt-16 bg-white px-8 py-4 rounded-full hover:bg-gray-200 transition font-medium">
            Learn More
          </button>
        </div>
    );
}
export default Hero;