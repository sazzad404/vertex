import React from "react";

const Footer = () => {
  return (
    <section className="">
      <hr className="mb-6 border-gray-200" />
      <div className="mx-auto p-10 max-w-7xl px-0">
        <div className="grid grid-cols-2 md:col-span-3 lg:grid-cols-6 gap-y-12 gap-x-8">
          <div className="col-span-2 md:col-span-3 lg:col-span-2 lg:pr-4">
            <img
              className="w-auto h-9"
              src="https://cdn.rareblocks.xyz/collection/celebration/images/logo.svg"
              alt=""
            />

            <p className="text-base leading-relaxed text-gray-600 mt-5">
              Amet minim mollit non deserunt ullamco est sit aliqua dolor do
              amet sint. Velit officia consequat duis enim velit mollit.
            </p>

            <ul className="flex items-center space-x-3 mt-7">
              {[
                "M19.633 7.997c.013.175.013.349.013.523 0 5.325-4.053 11.461-11.46 11.461...",
                "M13.397 20.997v-8.196h2.765l.411-3.209h-3.176V7.548c0-.926.258-1.56...",
                "M11.999 7.377a4.623 4.623 0 1 0 0 9.248 4.623 4.623 0 0 0 0-9.248z...",
                "M12.026 2c-5.509 0-9.974 4.465-9.974 9.974 0 4.406 2.857 8.145 6.821 9.465..."
              ].map((d, i) => (
                <li key={i}>
                  <a
                    href="#"
                    className="flex items-center justify-center text-white transition-all duration-200 bg-gray-800 rounded-full w-7 h-7 hover:bg-blue-600 focus:bg-blue-600"
                  >
                    <svg
                      className="w-4 h-4"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d={d}></path>
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold tracking-widest text-gray-400 uppercase">
              Company
            </p>
            <ul className="mt-5 space-y-3">
              {["About", "Features", "Works", "Career"].map((item, i) => (
                <li key={i}>
                  <a
                    href="#"
                    className="text-base text-black transition-all duration-200 hover:text-blue-600"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold tracking-widest text-gray-400 uppercase">
              Help
            </p>
            <ul className="mt-5 space-y-3">
              {[
                "Customer Support",
                "Delivery Details",
                "Terms & Conditions",
                "Privacy Policy",
              ].map((item, i) => (
                <li key={i}>
                  <a
                    href="#"
                    className="text-base text-black transition-all duration-200 hover:text-blue-600"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 md:col-span-1 lg:col-span-2 lg:pl-4">
            <p className="text-sm font-semibold tracking-widest text-gray-400 uppercase">
              Subscribe to newsletter
            </p>

            <form action="#" method="POST" className="mt-5">
              <div>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="block w-full p-3 text-black placeholder-gray-500 border border-gray-200 rounded-md focus:outline-none focus:border-blue-600"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center px-5 py-3 mt-3 font-semibold text-white bg-blue-600 rounded-md hover:bg-blue-700"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <hr className="mt-10 mb-6 border-gray-200" />
        <p className="text-sm text-center text-gray-600">
          © Copyright 2025, All Rights Reserved by Postcraft
        </p>
      </div>
    </section>
  );
};

export default Footer;
