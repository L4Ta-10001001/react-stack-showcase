import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate } from '@tanstack/react-router';
import { checkoutSchema, type CheckoutFormData } from '../schemas';
import { useCartStore } from '../store/useCartStore';

export function CheckoutPage() {
  const { totalPrice, clearCart, items } = useCartStore();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutFormData>({ resolver: zodResolver(checkoutSchema) });

  if (items.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-gray-500">No items to check out.</p>
      </div>
    );
  }

  const onSubmit = async (_data: CheckoutFormData) => {
    await new Promise((r) => setTimeout(r, 800));
    clearCart();
    navigate({ to: '/success' });
  };

  const field = (
    name: keyof CheckoutFormData,
    label: string,
    type = 'text'
  ) => (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      <input
        {...register(name)}
        type={type}
        className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
        data-testid={`checkout-${name}`}
      />
      {errors[name] && (
        <p className="text-red-500 text-xs mt-1">{errors[name]?.message}</p>
      )}
    </div>
  );

  return (
    <div className="max-w-lg mx-auto space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Checkout</h2>
        <p className="text-gray-500 text-sm">
          Form validated with <strong>React Hook Form + Zod</strong> ·
          On success, <code className="bg-gray-100 px-1 rounded">navigate()</code> from TanStack Router
        </p>
      </div>

      <div className="bg-violet-50 border border-violet-200 rounded-lg p-3">
        <p className="text-sm text-violet-700 font-medium">
          Order total: <span className="text-lg font-bold">${totalPrice().toFixed(2)}</span>
        </p>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white border border-gray-200 rounded-lg p-6 space-y-4"
        data-testid="checkout-form"
      >
        {field('name', 'Full Name')}
        {field('email', 'Email', 'email')}
        {field('address', 'Shipping Address')}
        {field('city', 'City')}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-violet-600 text-white py-2 rounded-md hover:bg-violet-700 disabled:opacity-50 transition-colors"
          data-testid="place-order-btn"
        >
          {isSubmitting ? 'Placing order...' : 'Place Order'}
        </button>
      </form>
    </div>
  );
}
