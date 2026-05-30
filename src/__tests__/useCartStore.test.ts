import { useCartStore } from '../store/useCartStore';
import type { Product } from '../types';

const productA: Product = { id: 1, name: 'Book A', price: 10, category: 'Books', description: '' };
const productB: Product = { id: 2, name: 'Tool B', price: 25, category: 'Tools', description: '' };

beforeEach(() => {
  useCartStore.setState({ items: [] });
});

describe('useCartStore', () => {
  it('starts empty', () => {
    expect(useCartStore.getState().items).toHaveLength(0);
  });

  it('adds a product to the cart', () => {
    useCartStore.getState().addItem(productA);
    const { items } = useCartStore.getState();
    expect(items).toHaveLength(1);
    expect(items[0].product.id).toBe(1);
    expect(items[0].quantity).toBe(1);
  });

  it('increments quantity when adding the same product twice', () => {
    useCartStore.getState().addItem(productA);
    useCartStore.getState().addItem(productA);
    const { items } = useCartStore.getState();
    expect(items).toHaveLength(1);
    expect(items[0].quantity).toBe(2);
  });

  it('removes a product', () => {
    useCartStore.getState().addItem(productA);
    useCartStore.getState().removeItem(1);
    expect(useCartStore.getState().items).toHaveLength(0);
  });

  it('updates quantity', () => {
    useCartStore.getState().addItem(productA);
    useCartStore.getState().updateQuantity(1, 5);
    expect(useCartStore.getState().items[0].quantity).toBe(5);
  });

  it('removes item when quantity updated to 0', () => {
    useCartStore.getState().addItem(productA);
    useCartStore.getState().updateQuantity(1, 0);
    expect(useCartStore.getState().items).toHaveLength(0);
  });

  it('calculates totalItems correctly', () => {
    useCartStore.getState().addItem(productA);
    useCartStore.getState().addItem(productA);
    useCartStore.getState().addItem(productB);
    expect(useCartStore.getState().totalItems()).toBe(3);
  });

  it('calculates totalPrice correctly', () => {
    useCartStore.getState().addItem(productA); // 10
    useCartStore.getState().addItem(productA); // 10 → qty 2 = 20
    useCartStore.getState().addItem(productB); // 25
    expect(useCartStore.getState().totalPrice()).toBeCloseTo(45);
  });

  it('clears the cart', () => {
    useCartStore.getState().addItem(productA);
    useCartStore.getState().addItem(productB);
    useCartStore.getState().clearCart();
    expect(useCartStore.getState().items).toHaveLength(0);
  });
});
