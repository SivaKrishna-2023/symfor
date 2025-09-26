const posts = [
  "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
  "https://images.unsplash.com/photo-1546069901-ba9599a7e63c",
  "https://images.unsplash.com/photo-1550547660-d9450f859349",
  "https://images.unsplash.com/photo-1502741338009-cac2772e18bc",
  "https://images.unsplash.com/photo-1606788075761-0e9a7f3cccd2",
];

export default function InstagramFeed() {
  return (
    <section className="px-8 py-12">
      <h2 className="text-2xl font-bold text-center">Check out @foodieland on Instagram</h2>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-8">
        {posts.map((img, i) => (
          <img key={i} src={img} alt="insta post" className="rounded-lg shadow" />
        ))}
      </div>
    </section>
  );
}
