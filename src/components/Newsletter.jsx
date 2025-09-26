export default function Newsletter() {
  return (
    <section className="px-8 py-12 bg-gray-50 text-center rounded-lg">
      <h2 className="text-2xl font-bold">Deliciousness to your inbox</h2>
      <p className="text-gray-600 mt-2">
        Sign up to receive the latest tasty recipes straight to your inbox.
      </p>
      <div className="mt-6 flex justify-center">
        <input
          type="email"
          placeholder="Your email address"
          className="px-4 py-2 border rounded-l-lg w-64"
        />
        <button className="bg-black text-white px-6 py-2 rounded-r-lg">Subscribe</button>
      </div>
    </section>
  );
}
