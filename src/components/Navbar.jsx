const links = [
  { label: "Product", href: "#product" },
  { label: "Customers", href: "#customers" },
  { label: "Company", href: "#company" },
];
function Navbar() {
  return (
    <div className="flex items-center px-6 md:px-12 lg:px-32 py-6">
      <div className="text-2xl md:text-5xl text-white font-semibold">
        GRAVITY
      </div>

      <div className="flex items-center ml-auto gap-6 md:gap-10 lg:gap-40">
        <div
          className="hidden lg:flex gap-8 text-gray-200 font-semibold"
          style={{ textShadow: "0 1px 3px rgba(0,0,0,0.8)" }}
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-white cursor-pointer transition"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-6">
          <div className="text-white hover:text-gray-300 cursor-pointer transition">
            Sign in
          </div>

          <button className="bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 px-5 py-2 rounded-full hover:opacity-90 transition">
            Learn more
          </button>
        </div>
      </div>
    </div>
  );
}
export default Navbar;
