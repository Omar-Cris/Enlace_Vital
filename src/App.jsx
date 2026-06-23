import { useEffect, useMemo, useState } from 'react';
import { CartPanel } from './components/CartPanel';
import { MenuBar } from './components/MenuBar';
import { ProfilePanel } from './components/ProfilePanel';
import { initialProducts, initialRestaurants } from './data/catalog';
import { AuthView } from './features/auth/AuthView';
import { MarketView } from './features/products/MarketView';
import { PublishView } from './features/products/PublishView';
import { RestaurantCatalogView } from './features/restaurants/RestaurantCatalogView';
import { isSupabaseConfigured } from './lib/supabaseRest';
import { clearSession, getStoredSession, getUserRole, updateUserMetadata } from './services/authService';
import { createProduct, createRestaurant, deleteProduct, fetchProducts, fetchRestaurants } from './services/catalogService';

export function App() {
  const [session, setSession] = useState(() => getStoredSession());
  const [products, setProducts] = useState(initialProducts);
  const [restaurants, setRestaurants] = useState(initialRestaurants);
  const [query, setQuery] = useState('');
  const [zone, setZone] = useState('Todas las zonas');
  const [restaurantQuery, setRestaurantQuery] = useState('');
  const [restaurantDistrict, setRestaurantDistrict] = useState('Todos');
  const [activeView, setActiveView] = useState('market');
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [syncMessage, setSyncMessage] = useState(
    isSupabaseConfigured ? 'Conectando con Supabase...' : 'Modo prototipo: configura .env para guardar en Supabase.',
  );

  const userRole = getUserRole(session?.user);
  const canPublishProducts = userRole === 'producer';
  const canManageRestaurants = userRole === 'restaurant_owner';

  useEffect(() => {
    if (!isSupabaseConfigured || !session) return;

    let isMounted = true;

    async function loadCatalog() {
      try {
        const [productsData, restaurantsData] = await Promise.all([fetchProducts(), fetchRestaurants()]);
        if (!isMounted) return;

        setProducts(productsData);
        setRestaurants(restaurantsData);
        setSyncMessage('Datos sincronizados con Supabase.');
      } catch (error) {
        if (!isMounted) return;
        setSyncMessage('No se pudo conectar con Supabase. Usando datos locales.');
        console.error(error);
      }
    }

    loadCatalog();

    return () => {
      isMounted = false;
    };
  }, [session]);

  useEffect(() => {
    if (!canPublishProducts && activeView === 'publish') {
      setActiveView('market');
    }
  }, [activeView, canPublishProducts]);

  const filteredProducts = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    return products.filter((product) => {
      const matchesZone = zone === 'Todas las zonas' || product.zone === zone;
      const matchesQuery =
        !normalized ||
        [product.name, product.producer, product.origin, product.zone].some((value) =>
          value.toLowerCase().includes(normalized),
        );

      return matchesZone && matchesQuery;
    });
  }, [products, query, zone]);

  const filteredRestaurants = useMemo(() => {
    const normalized = restaurantQuery.trim().toLowerCase();

    return restaurants.filter((restaurant) => {
      const matchesDistrict = restaurantDistrict === 'Todos' || restaurant.district === restaurantDistrict;
      const matchesQuery =
        !normalized ||
        [restaurant.name, restaurant.district, restaurant.cuisine, restaurant.address].some((value) =>
          value.toLowerCase().includes(normalized),
        );

      return matchesDistrict && matchesQuery;
    });
  }, [restaurants, restaurantQuery, restaurantDistrict]);

  const totalQuantity = filteredProducts.reduce((sum, product) => sum + product.quantity, 0);
  const cartCount = cartItems.reduce((sum, item) => sum + item.cartQuantity, 0);
  const cartTotal = cartItems.reduce((sum, item) => sum + item.price * item.cartQuantity, 0);

  const handleAddProduct = async (product) => {
    if (!canPublishProducts) {
      throw new Error('Solo los productores pueden publicar productos.');
    }

    if (!isSupabaseConfigured) {
      setProducts((current) => [product, ...current]);
      setSyncMessage('Producto guardado localmente. Configura Supabase para persistirlo.');
      return;
    }

    const savedProduct = await createProduct(product);
    setProducts((current) => [savedProduct, ...current]);
    setSyncMessage('Producto guardado en Supabase.');
  };

  const handleDeleteProduct = async (product) => {
    if (!canPublishProducts) {
      throw new Error('Solo los productores pueden eliminar productos.');
    }

    const confirmed = window.confirm(`¿Eliminar "${product.name}" del catálogo?`);
    if (!confirmed) return;

    if (isSupabaseConfigured) {
      await deleteProduct(product.id);
    }

    setProducts((current) => current.filter((item) => item.id !== product.id));
    setCartItems((current) => current.filter((item) => item.id !== product.id));
    setSyncMessage('Producto eliminado.');
  };

  const handleAddRestaurant = async (restaurant) => {
    if (!canManageRestaurants) {
      throw new Error('Solo los dueños de restaurante pueden agregar restaurantes.');
    }

    if (!isSupabaseConfigured) {
      setRestaurants((current) => [restaurant, ...current]);
      setSyncMessage('Restaurante guardado localmente. Configura Supabase para persistirlo.');
      return;
    }

    const savedRestaurant = await createRestaurant(restaurant);
    setRestaurants((current) => [savedRestaurant, ...current]);
    setSyncMessage('Restaurante guardado en Supabase.');
  };

  const handleLogout = () => {
    clearSession();
    setSession(null);
    setActiveView('market');
    setCartItems([]);
    setProducts(initialProducts);
    setRestaurants(initialRestaurants);
  };

  const handleAddToCart = (product) => {
    setCartItems((current) => {
      const existing = current.find((item) => item.id === product.id);
      if (existing) {
        return current.map((item) =>
          item.id === product.id ? { ...item, cartQuantity: item.cartQuantity + 1 } : item,
        );
      }

      return [{ ...product, cartQuantity: 1 }, ...current];
    });
    setIsCartOpen(true);
  };

  const updateCartQuantity = (productId, amount) => {
    setCartItems((current) =>
      current
        .map((item) => (item.id === productId ? { ...item, cartQuantity: item.cartQuantity + amount } : item))
        .filter((item) => item.cartQuantity > 0),
    );
  };

  const handleSaveProfile = async ({ fullName, role }) => {
    const updatedSession = await updateUserMetadata({ accessToken: session.access_token, fullName, role });
    setSession(updatedSession);
  };

  const handleCheckout = (paymentMethod) => {
    setCartItems([]);
    setSyncMessage(`Compra registrada con ${paymentMethod === 'visa' ? 'Visa' : 'Yape'} en modo prototipo.`);
  };

  if (!session) {
    return <AuthView onAuth={setSession} />;
  }

  return (
    <main className="min-h-screen bg-stone-50 text-stone-900">
      <MenuBar
        activeView={activeView}
        canPublishProducts={canPublishProducts}
        cartCount={cartCount}
        user={session.user}
        userRole={userRole}
        onLogout={handleLogout}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenProfile={() => setIsProfileOpen(true)}
        onOpenMarket={() => setActiveView('market')}
        onOpenPublish={() => setActiveView('publish')}
        onOpenCatalog={() => setActiveView('catalog')}
      />

      <div className="border-b border-stone-200 bg-white/80 px-4 py-2 text-center text-xs font-semibold text-stone-500">
        {syncMessage}
      </div>

      <MarketView
        isActive={activeView === 'market'}
        filteredProducts={filteredProducts}
        products={products}
        query={query}
        setQuery={setQuery}
        zone={zone}
        setZone={setZone}
        totalQuantity={totalQuantity}
        onAddToCart={handleAddToCart}
        canDeleteProduct={(product) => canPublishProducts && (!product.user_id || product.user_id === session.user.id)}
        onDeleteProduct={handleDeleteProduct}
      />

      {canPublishProducts ? (
        <PublishView
          isActive={activeView === 'publish'}
          onAddProduct={handleAddProduct}
        />
      ) : null}

      <RestaurantCatalogView
        isActive={activeView === 'catalog'}
        canManageRestaurants={canManageRestaurants}
        filteredRestaurants={filteredRestaurants}
        restaurantQuery={restaurantQuery}
        setRestaurantQuery={setRestaurantQuery}
        restaurantDistrict={restaurantDistrict}
        setRestaurantDistrict={setRestaurantDistrict}
        onAddRestaurant={handleAddRestaurant}
      />

      <ProfilePanel
        isOpen={isProfileOpen}
        user={session.user}
        userRole={userRole}
        onClose={() => setIsProfileOpen(false)}
        onSaveProfile={handleSaveProfile}
        onLogout={handleLogout}
      />

      <CartPanel
        isOpen={isCartOpen}
        cartItems={cartItems}
        total={cartTotal}
        onClose={() => setIsCartOpen(false)}
        onIncrease={(id) => updateCartQuantity(id, 1)}
        onDecrease={(id) => updateCartQuantity(id, -1)}
        onRemove={(id) => setCartItems((current) => current.filter((item) => item.id !== id))}
        onCheckout={handleCheckout}
      />
    </main>
  );
}
