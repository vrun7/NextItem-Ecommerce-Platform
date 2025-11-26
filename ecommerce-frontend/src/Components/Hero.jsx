import heroImg from "../assets/heroimage.jpg"
import { NavLink } from "react-router-dom";

export default function Hero() {
  return (
    <section 
      className="px-12 py-32 bg-cover bg-center rounded-3xl mx-6 mt-10 flex flex-col justify-center"
      style={{ backgroundImage: `url(${heroImg})` }}   
    >
      <div className="max-w-lg bg-white backdrop-blur-sm p-6 rounded-2xl">
        <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight">
          Shine in <span className="text-green-600">Your Own Style</span>
        </h1>

        <p className="text-gray-600 mt-4 text-lg">
          Discover premium fashion and lifestyle products curated just for you.
        </p>

        <NavLink 
          to="/shop"
          className="inline-block mt-6 px-8 py-3 bg-green-600 hover:bg-green-700 text-white text-lg rounded-full transition-all duration-300"
        >
          Shop Now
        </NavLink>
      </div>
    </section>
  );
}
