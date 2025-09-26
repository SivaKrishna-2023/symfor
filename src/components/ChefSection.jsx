export default function ChefSection() {
  return (
    <section className="px-8 py-12 flex flex-col md:flex-row items-center gap-8 bg-gray-50 rounded-lg">
      <img
        src="https://images.unsplash.com/photo-1586015555751-63d9eacdfc37"
        alt="chef"
        className="w-full md:w-1/2 rounded-lg"
      />
      <div>
        <h2 className="text-2xl font-bold">Everyone can be a chef in their own kitchen</h2>
        <p className="text-gray-600 mt-4">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </p>
        <button className="mt-6 bg-black text-white px-6 py-3 rounded-lg">
          Learn More
        </button>
      </div>
    </section>
  );
}
