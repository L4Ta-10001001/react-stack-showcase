import { PRODUCTS } from '../data/products';
import { useCartStore } from '../store/useCartStore';
import { Link } from '@tanstack/react-router';

export function ShopPage() {
  const addItem = useCartStore((s) => s.addItem);
  const items = useCartStore((s) => s.items);

  const getQuantity = (id: number) =>
    items.find((i) => i.product.id === id)?.quantity ?? 0;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Shop</h1>
        <p className="text-gray-500 text-sm mt-1">
          Cart state managed with <strong>Zustand</strong> · Routes typed with{' '}
          <strong>TanStack Router</strong>
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4" data-testid="product-grid">
        {PRODUCTS.map((product) => {
          const qty = getQuantity(product.id);
          return (
            <div
              key={product.id}
              className="bg-white border border-gray-200 rounded-lg p-4 flex flex-col gap-3"
              data-testid="product-card"
            >
              <div className="flex justify-between items-start">
                <span className="text-xs bg-violet-100 text-violet-700 px-2 py-0.5 rounded-full">
                  {product.category}
                </span>
                <span className="font-bold text-gray-900">${product.price}</span>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">{product.name}</h3>
                <p className="text-gray-500 text-sm mt-1">{product.description}</p>
              </div>
              <button
                onClick={() => addItem(product)}
                className="mt-auto bg-violet-600 text-white px-4 py-2 rounded-md text-sm hover:bg-violet-700 transition-colors"
                data-testid="add-to-cart-btn"
              >
                {qty > 0 ? `Add more (${qty} in cart)` : 'Add to Cart'}
              </button>
            </div>
          );
        })}
      </div>

      <div className="text-center">
        <Link
          to="/cart"
          className="inline-block bg-gray-800 text-white px-6 py-2 rounded-lg hover:bg-gray-900 transition-colors"
        >
          View Cart →
        </Link>
      </div>
    </div>
  );
}
