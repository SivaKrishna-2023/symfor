import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Categories from "../components/Categories";
import RecipesGrid from "../components/RecipesGrid";
import ChefSection from "../components/ChefSection";
import InstagramFeed from "../components/InstagramFeed";
import Newsletter from "../components/Newsletter";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div className="bg-white text-gray-900">
      <Navbar />
      <Hero />
      <Categories />
      <RecipesGrid />
      <ChefSection />
      <InstagramFeed />
      <Newsletter />
      <Footer />
    </div>
  );
}
