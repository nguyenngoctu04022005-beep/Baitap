import ProductCard from './compoment/ProductCard';

export default async function Page() {
  const res = await fetch('https://fakestoreapi.com/products');
  const products = await res.json();

  return (
    <div className="min-h-screen bg-[#d6d6c5]">
      {' '}
      {/* Nền màu Stone nhạt cực sang */}
      {/* Header: Tối giản và tinh tế */}
      <header className="max-w-7xl mx-auto pt-16 pb-12 px-6 text-center">
        <h1 className="text-5xl md:text-6xl font-serif text-stone-900 tracking-tight mb-4 uppercase">
          Shop Ngoc Tu
        </h1>
        <p className="text-stone-500 font-light tracking-[0.3em] text-xs uppercase">
          Premium Selection & Lifestyle
        </p>
        <div className="mt-8 h-[1px] w-24 bg-stone-300 mx-auto"></div>
      </header>
      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 pb-24">
        {/* Bộ lọc giả (Trông chuyên nghiệp hơn) */}
        <div className="flex justify-between items-center mb-10 text-[11px] uppercase tracking-widest text-stone-400 font-bold border-b border-stone-200 pb-4">
          <span>{products.length} Products</span>
          <div className="flex gap-6">
            <button className="hover:text-stone-900 transition">Sort by</button>
            <button className="hover:text-stone-900 transition">Filter</button>
          </div>
        </div>

        {/* Grid Layout: Tự động điều chỉnh số cột theo màn hình */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-12">
          {products.map((p: any) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </main>
      {/* Footer đơn giản */}
      <footer className="border-t border-stone-200 py-12 text-center">
        <p className="text-stone-400 text-[10px] tracking-widest uppercase">
          © 2026 Shop Ngoc Tu. All Rights Reserved.
        </p>
      </footer>
    </div>
  );
}
