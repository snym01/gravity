function Footer(){
    return(
        <div className="bg-gray-900 text-white py-20">
        <div className="flex flex-col md:flex-row justify-between items-center max-w-6xl mx-auto px-6 md:px-8">
          <div className = "text-center md:text-left ">
            <h1 className="text-3xl font-bold">GRAVITY</h1>

            <p className="text-gray-400 mt-2">
              AI-powered customer support for modern teams.
            </p>
          </div>

          <div className=" mt-6 md:mt-0 flex gap-6 md:gap-12 text-gray-300">
            <div>Product</div>
            <div>Industries</div>
            <div>Customers</div>
            <div>Company</div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-10 pt-6 text-center text-gray-400">
          © 2026 Gravity. All rights reserved.
        </div>
      </div>
    );
}
export default Footer;