import { FaFacebook, FaTwitter, FaInstagram } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gray-50 py-8 px-8 mt-12 border-t">
      <div className="flex flex-col md:flex-row justify-between items-center">
        <h1 className="text-2xl font-bold">Foodieland</h1>
        <ul className="flex space-x-6 text-gray-600 font-medium mt-4 md:mt-0">
          <li>Recipes</li>
          <li>Blog</li>
          <li>Contact</li>
          <li>About us</li>
        </ul>
        <div className="flex space-x-4 text-gray-600 text-xl mt-4 md:mt-0">
          <FaFacebook />
          <FaTwitter />
          <FaInstagram />
        </div>
      </div>
      <p className="text-center text-gray-500 mt-6 text-sm">
        © 2025 Foodieland. Powered by Webflow
      </p>
    </footer>
  );
}
