import { FaFacebook, FaTwitter, FaInstagram } from "react-icons/fa";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center py-4 px-6 md:px-12 bg-white shadow-md sticky top-0 z-50">
      <h1 className="text-2xl md:text-3xl font-extrabold text-gray-800">Foodieland</h1>
      <ul className="hidden md:flex space-x-8 text-gray-600 font-medium">
        {["Home", "Recipes", "Blog", "Contact", "About us"].map((item) => (
          <li
            key={item}
            className="cursor-pointer hover:text-black transition-colors"
          >
            {item}
          </li>
        ))}
      </ul>

      <div className="flex space-x-4 text-gray-600 text-xl">
        <FaFacebook className="cursor-pointer hover:text-blue-600 transition" />
        <FaTwitter className="cursor-pointer hover:text-sky-500 transition" />
        <FaInstagram className="cursor-pointer hover:text-pink-500 transition" />
      </div>
    </nav>
  );
}
