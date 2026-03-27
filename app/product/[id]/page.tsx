interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
}

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const res = await fetch(`https://fakestoreapi.com/products/${id}`);
  const product: Product = await res.json();

  return (
    <div className="min-h-screen bg-[#d8d8bd] py-12 px-6">
      <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-sm border border-stone-100 overflow-hidden">
        <div className="flex flex-col md:flex-row">
          {/* Cột Trái: Hình ảnh sản phẩm */}
          <div className="w-full md:w-1/2 bg-stone-50 p-12 flex items-center justify-center border-b md:border-b-0 md:border-r border-stone-100">
            <div className="relative aspect-square w-full max-w-[400px]">
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-full object-contain mix-blend-multiply transition-transform duration-500 hover:scale-105"
              />
            </div>
          </div>

          {/* Cột Phải: Thông tin sản phẩm */}
          <div className="w-full md:w-1/2 p-8 md:p-16 flex flex-col justify-center">
            {/* Category & Breadcrumb nhỏ */}
            <nav className="text-[10px] uppercase tracking-[0.2em] text-stone-400 font-bold mb-4 flex gap-2">
              <span className="hover:text-stone-900 cursor-pointer">Shop</span>
              <span>/</span>
              <span className="text-stone-900">{product.category}</span>
            </nav>

            {/* Tiêu đề */}
            <h1 className="text-3xl md:text-4xl font-serif text-stone-900 leading-tight mb-6">
              {product.title}
            </h1>

            {/* Giá tiền */}
            <div className="flex items-baseline gap-4 mb-8 pb-8 border-b border-stone-100">
              <span className="text-3xl font-bold text-stone-900">
                ${product.price}
              </span>
              <span className="text-stone-400 text-sm line-through">
                ${(product.price * 1.2).toFixed(2)}
              </span>
            </div>

            {/* Mô tả */}
            <div className="mb-10">
              <h4 className="text-[11px] uppercase tracking-widest font-bold text-stone-900 mb-3">
                Description
              </h4>
              <p className="text-stone-600 leading-relaxed text-sm font-light italic">
                {product.description}
              </p>
            </div>

            {/* Nút bấm hành động */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="flex-1 bg-stone-900 text-white py-4 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-stone-800 transition-all active:scale-95 shadow-lg shadow-stone-200">
                Add to Cart
              </button>
              <button className="px-6 py-4 rounded-xl border border-stone-200 text-stone-600 hover:bg-stone-50 transition-all active:scale-95">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                </svg>
              </button>
            </div>

            {/* Cam kết nhỏ dưới nút */}
            <div className="mt-8 flex items-center gap-6 text-[10px] text-stone-400 uppercase tracking-tighter font-medium">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div> In
                Stock
              </div>
              <div>Free Worldwide Shipping</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
