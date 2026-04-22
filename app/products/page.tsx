// ISR: revalidate every 60 seconds
// Note: jsonplaceholder does not have a /products endpoint,
// so we fall back to /posts as a stand-in for product data.

interface Product {
  id: number;
  title: string;
  body: string;
  userId: number;
}

export const revalidate = 60;

export default async function ProductsPage() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
    next: { revalidate: 60 },
  });
  const products: Product[] = await res.json();

  return (
    <section className="max-w-5xl mx-auto px-6 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-1">Products</h1>
        <span className="inline-block bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full">
          ISR — revalidates every 60s
        </span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.slice(0, 12).map((product) => (
          <div
            key={product.id}
            className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow"
          >
            <span className="text-xs text-slate-400 font-medium">
              #{product.id}
            </span>
            <h2 className="text-base font-semibold mt-1 mb-2 capitalize leading-snug">
              {product.title}
            </h2>
            <p className="text-sm text-slate-500 line-clamp-3">
              {product.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
