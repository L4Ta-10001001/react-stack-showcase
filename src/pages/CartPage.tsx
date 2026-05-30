import { Link } from '@tanstack/react-router';
import { useCartStore } from '../store/useCartStore';

export function CartPage() {
  const { items, removeItem, updateQuantity, totalPrice, totalItems } = useCartStore();

  if (items.length === 0) {
    return (
      <div className="text-center py-16 space-y-4">
        <p className="text-4xl">🛒</p>
        <h2 className="text-xl font-semibold text-gray-700">Your cart is empty</h2>
        <Link
          to="/"
          className="inline-block bg-violet-600 text-white px-5 py-2 rounded-lg hover:bg-violet-700 transition-colors"
        >
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">
        Cart ({totalItems()} items)
      </h2>

      <div className="space-y-3" data-testid="cart-items">
        {items.map((item) => (
          <div
            key={item.product.id}
            className="bg-white border border-gray-200 rounded-lg p-4 flex items-center gap-4"
            data-testid="cart-item"
          >
            <div className="flex-1">
              <p className="font-semibold text-gray-900">{item.product.name}</p>
              <p className="text-gray-500 text-sm">${item.product.price} each</p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100"
              >
                −
              </button>
              <span className="w-8 text-center font-medium" data-testid="item-quantity">
                {item.quantity}
              </span>
              <button
                onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100"
              >
                +
              </button>
            </div>

            <p className="font-bold text-gray-900 w-20 text-right">
              ${(item.product.price * item.quantity).toFixed(2)}
            </p>

            <button
              onClick={() => removeItem(item.product.id)}
              className="text-red-400 hover:text-red-600 text-sm"
              data-testid="remove-item-btn"
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="bg-gray-100 rounded-lg p-4 flex justify-between items-center">
        <span className="font-semibold text-gray-700">Total</span>
        <span className="text-2xl font-bold text-gray-900" data-testid="cart-total">
          ${totalPrice().toFixed(2)}
        </span>
      </div>

      <div className="flex gap-3">
        <Link to="/" className="border border-gray-300 text-gray-700 px-5 py-2 rounded-lg hover:bg-gray-50">
          ← Continue Shopping
        </Link>
        <Link
          to="/checkout"
          className="bg-violet-600 text-white px-5 py-2 rounded-lg hover:bg-violet-700 transition-colors"
          data-testid="checkout-link"
        >
          Proceed to Checkout →
        </Link>
      </div>
    </div>
  );
}
