import { Link } from '@tanstack/react-router';

export function SuccessPage() {
  return (
    <div className="text-center py-16 space-y-4" data-testid="success-page">
      <div className="text-6xl">🎉</div>
      <h2 className="text-2xl font-bold text-green-700">Order Placed!</h2>
      <p className="text-gray-500">
        Your order has been confirmed. Thank you for shopping with React Dojo.
      </p>
      <Link
        to="/"
        className="inline-block bg-violet-600 text-white px-6 py-2 rounded-lg hover:bg-violet-700 transition-colors"
      >
        Back to Shop
      </Link>
    </div>
  );
}
