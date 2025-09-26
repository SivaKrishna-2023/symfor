export default function Hero() {
  return (
    <section className="grid md:grid-cols-2 items-center gap-8 px-8 py-12">
      <div>
        <span className="text-sm text-blue-500 font-semibold">Hot Recipes</span>
        <h2 className="text-4xl md:text-5xl font-bold mt-2">
          Spicy delicious chicken wings
        </h2>
        <p className="text-gray-600 mt-4">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.
        </p>
        <div className="mt-6 flex items-center space-x-4">
          <img
            src="https://randomuser.me/api/portraits/men/32.jpg"
            alt="author"
            className="w-12 h-12 rounded-full"
          />
          <div>
            <p className="font-medium">John Doe</p>
            <p className="text-sm text-gray-500">March 2025</p>
          </div>
        </div>
        <button className="mt-6 bg-black text-white px-6 py-3 rounded-lg">
          View Recipes
        </button>
      </div>
      <img
        src="https://images.unsplash.com/photo-1604908177070-190e32c41c1b"
        alt="chicken wings"
        className="rounded-xl shadow-lg"
      />
    </section>
  );
}
