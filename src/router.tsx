import {
  createRootRoute,
  createRoute,
  createRouter,
  Outlet,
  Link,
  useRouter,
} from '@tanstack/react-router';
import { useCartStore } from './store/useCartStore';
import { ShopPage } from './pages/ShopPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { SuccessPage } from './pages/SuccessPage';
import { AboutPage } from './pages/AboutPage';

// ── Root Layout ──────────────────────────────────────────────
function RootLayout() {
  const totalItems = useCartStore((s) => s.totalItems());

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-violet-600 shadow-md">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center gap-3">
          <span className="text-white font-bold text-lg mr-4">React Dojo 04</span>
          <NavLink to="/">Shop</NavLink>
          <NavLink to="/about">About</NavLink>
          <Link
            to="/cart"
            className="ml-auto flex items-center gap-2 bg-violet-700 hover:bg-violet-800 text-white px-4 py-2 rounded-lg text-sm transition-colors"
            data-testid="cart-link"
          >
            Cart
            {totalItems > 0 && (
              <span className="bg-yellow-400 text-gray-900 text-xs font-bold px-2 py-0.5 rounded-full" data-testid="cart-badge">
                {totalItems}
              </span>
            )}
          </Link>
        </div>
      </nav>
      <main className="max-w-5xl mx-auto px-4 py-8">
        <Outlet />
      </main>
    </div>
  );
}

function NavLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <Link
      to={to}
      className="px-4 py-2 rounded-md text-sm font-medium text-violet-100 hover:bg-violet-700 transition-colors"
      activeProps={{ className: 'px-4 py-2 rounded-md text-sm font-medium bg-violet-800 text-white' }}
    >
      {children}
    </Link>
  );
}

// ── Route definitions ─────────────────────────────────────────
const rootRoute = createRootRoute({ component: RootLayout });

const shopRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: ShopPage,
});

const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/about',
  component: AboutPage,
});

const cartRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/cart',
  component: CartPage,
});

const checkoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/checkout',
  component: CheckoutPage,
});

const successRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/success',
  component: SuccessPage,
});

const routeTree = rootRoute.addChildren([
  shopRoute,
  aboutRoute,
  cartRoute,
  checkoutRoute,
  successRoute,
]);

// Router is fully typed — navigate() and Link to= are type-checked
export const router = createRouter({ routeTree });

// Register type for useRouter / Link type inference
declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export { useRouter };
