import React, { useState, useEffect, useRef, use } from "react";
import { FcGoogle } from "react-icons/fc";
import { FaGithub } from "react-icons/fa";
import { AuthContext } from "../../Provider/AuthProvider";
export default function Banner() {
  const slides = [
    "https://i.ibb.co/MDqVPDJr/webdev.jpg",
    "https://cdn.rareblocks.xyz/collection/celebration/images/hero/1/hero-img.png",
    "https://cdn.rareblocks.xyz/collection/celebration/images/hero/2/hero-img.png",
    "https://i.ibb.co/mrJ6G4Wv/guiter-Lesson.webp",
    "https://i.ibb.co/4gVfjgsC/english-Copursejpg.jpg",
    "https://i.ibb.co/27y67Yxt/Yoga.jpg",
    "https://i.ibb.co/Kj2bBQ3H/photgraphy.jpg",
  ];

  const [current, setCurrent] = useState(0);
  const slideInterval = useRef(null);

  const { googleAuthProvider, githubAuthProvider, user } = use(AuthContext);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const goToSlide = (index) => {
    setCurrent(index);
  };

  useEffect(() => {
    slideInterval.current = setInterval(nextSlide, 3000);
    return () => clearInterval(slideInterval.current);
  }, []);

  const pauseSlide = () => clearInterval(slideInterval.current);
  const resumeSlide = () =>
    (slideInterval.current = setInterval(nextSlide, 3000));

  // auth with google
  const handleSignInWithGoogle = () => {
    googleAuthProvider()
      .then((result) => {
        const user = result.user;
        console.log(user);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  // auth with github

  const handleSignInWithGithub = () => {
    githubAuthProvider()
      .then((result) => {
        console.log(result);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <div className="bg-white text-center lg:text-left">
      <section className="bg-[#FCF8F1] bg-opacity-30 py-10 sm:py-16 lg:py-24">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="grid items-center grid-cols-1 gap-12 lg:grid-cols-2">
            <div>
              <p className="text-base font-semibold tracking-wider text-blue-600 uppercase">
                A social media for learners
              </p>
              <h1 className="mt-4 text-4xl font-bold text-black lg:mt-8 sm:text-6xl xl:text-8xl">
                Discover & Buy Courses You Love
              </h1>
              <p className="mt-4 text-base text-black lg:mt-8 sm:text-xl">
                Grow your career fast with right mentor.
              </p>

              {!user && (
                <div>
                  <button
                    onClick={handleSignInWithGoogle}
                    className="btn 		px-10 py-8   items-center  mt-8 font-semibold text-black transition-all duration-200 bg-yellow-300 rounded-full lg:mt-16 hover:bg-yellow-400 focus:bg-yellow-400"
                  >
                    <p className="flex gap-2 items-center text-xl">
                      <FcGoogle size={24} /> Login with Google
                    </p>
                  </button>

                  <p className="mt-5  text-gray-600">
                    <button
                      onClick={handleSignInWithGithub}
                      className="btn px-10 py-8 rounded-4xl bg-black text-white border-black"
                    >
                      <p className="text-xl flex items-center gap-2">
                        {" "}
                        <FaGithub size={24} />
                        Login with GitHub
                      </p>
                    </button>
                  </p>
                </div>
              )}
            </div>

            <div
              className="relative w-full overflow-hidden rounded-xl shadow-2xl h-64 sm:h-80 md:h-96"
              onMouseEnter={pauseSlide}
              onMouseLeave={resumeSlide}
            >
              <div
                className="flex transition-transform duration-1000 ease-in-out h-full"
                style={{ transform: `translateX(-${current * 100}%)` }}
              >
                {slides.map((img, index) => (
                  <div key={index} className="flex-shrink-0 w-full h-full">
                    <img
                      src={img}
                      alt={`Slide ${index + 1}`}
                      className="w-full h-full object-center object-cover"
                    />
                  </div>
                ))}
              </div>

              <button
                onClick={prevSlide}
                className="absolute top-1/2 left-4 transform -translate-y-1/2 bg-white p-3 rounded-full shadow-xl hover:bg-yellow-300 transition"
              >
                ❮
              </button>
              <button
                onClick={nextSlide}
                className="absolute top-1/2 right-4 transform -translate-y-1/2 bg-white p-3 rounded-full shadow-xl hover:bg-yellow-300 transition"
              >
                ❯
              </button>

              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-3">
                {slides.map((_, index) => (
                  <button
                    key={index}
                    className={`w-3 h-3 rounded-full transition-all ${
                      current === index
                        ? "bg-yellow-400 scale-125"
                        : "bg-white hover:bg-yellow-300"
                    }`}
                    onClick={() => goToSlide(index)}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
