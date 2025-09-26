const categories = [
  { name: "Breakfast", img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836" },
  { name: "Vegan", img: "https://images.unsplash.com/photo-1502741338009-cac2772e18bc" },
  { name: "Meat", img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836" },
  { name: "Dessert", img: "https://images.unsplash.com/photo-1550547660-d9450f859349" },
  { name: "Lunch", img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c" },
  { name: "Chocolate", img: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092" },
];

export default function Categories() {
  return (
    <section className="px-8 py-12">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Categories</h2>
        <button className="bg-blue-100 px-4 py-2 rounded-md text-blue-600 font-semibold">
          View All Categories
        </button>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-6 gap-6 mt-8">
        {categories.map((cat, index) => (
          <div key={index} className="text-center">
            <img src={cat.img} alt={cat.name} className="w-full h-28 object-cover rounded-lg" />
            <p className="mt-2 font-medium">{cat.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
