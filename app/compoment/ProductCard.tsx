import Link from 'next/link';

interface Product {
  id: number;
  title: string;
  price: number;
  image: string;
  category?: string; // FakeStoreAPI có cái này, dùng sẽ đẹp hơn
}

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/product/${product.id}`} className="group">
      <div className="bg-white p-5 rounded-2xl transition-all duration-300 hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex flex-col items-center border border-stone-100 h-full">
        {/* Khung chứa ảnh: Tỉ lệ vuông, nền sáng để nổi bật sản phẩm */}
        <div className="w-full aspect-square bg-stone-50 rounded-xl overflow-hidden mb-6 flex items-center justify-center p-8">
          <img
            src={product.image}
            alt={product.title}
            className="max-h-full object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-110"
          />
        </div>

        {/* Nội dung: Căn lề trái hoặc giữa tùy bạn, ở đây mình để giữa cho giống ảnh cũ */}
        <div className="text-center flex flex-col flex-grow w-full">
          {/* Category mờ (nếu có) */}
          <span className="text-[10px] uppercase tracking-widest text-stone-400 mb-1 font-semibold">
            Essential Collection
          </span>

          <h2 className="text-sm font-medium text-stone-800 line-clamp-2 h-10 mb-2 group-hover:text-stone-600 transition-colors px-2">
            {product.title}
          </h2>

          <div className="mt-auto pt-2">
            <p className="text-lg font-bold text-stone-900 leading-none">
              ${product.price}
            </p>

            {/* Nút giả lập để tăng độ thẩm mỹ */}
            <div className="mt-4 py-2 text-[11px] font-bold uppercase tracking-tighter border-t border-stone-100 text-stone-400 group-hover:text-stone-900 group-hover:border-stone-900 transition-all">
              View Details
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
