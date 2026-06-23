import { Icon, icons } from './Icon';
import { Logo } from './Logo';

const roleLabels = {
  producer: 'Productor',
  mayorista: 'Mayorista',
  minorista: 'Minorista',
  restaurant_owner: 'Dueño de restaurante',
};

export function MenuBar({
  activeView,
  canPublishProducts,
  cartCount,
  user,
  userRole,
  onLogout,
  onOpenCart,
  onOpenProfile,
  onOpenMarket,
  onOpenPublish,
  onOpenCatalog,
}) {
  const itemClass = (isActive) =>
    `inline-flex min-h-10 items-center rounded-md px-4 py-2 text-sm font-bold transition ${
      isActive
        ? 'bg-stone-950 text-white shadow-sm'
        : 'text-stone-700 hover:bg-stone-100 hover:text-emerald-800'
    }`;

  return (
    <nav className="sticky top-0 z-40 border-b border-stone-200 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <button onClick={onOpenMarket} className="flex items-center gap-3 self-start">
            <Logo showText />
          </button>

          <div className="flex flex-wrap items-center justify-end gap-2">
            <span className="rounded-md bg-stone-100 px-3 py-2 text-xs font-bold text-stone-600">
              {roleLabels[userRole] ?? 'Usuario'}
            </span>
            <button
              onClick={onOpenCart}
              className="relative inline-flex min-h-10 items-center gap-2 rounded-md border border-stone-300 bg-white px-3 text-sm font-bold text-stone-700 transition hover:border-emerald-500 hover:text-emerald-800"
            >
              <Icon path={icons.shoppingBag} className="h-4 w-4" />
              Carrito
              {cartCount > 0 ? (
                <span className="absolute -right-2 -top-2 grid h-5 min-w-5 place-items-center rounded-full bg-emerald-700 px-1 text-xs text-white">
                  {cartCount}
                </span>
              ) : null}
            </button>
            <button
              onClick={onOpenProfile}
              className="inline-flex min-h-10 items-center gap-2 rounded-md bg-stone-950 px-3 text-sm font-bold text-white transition hover:bg-emerald-700"
            >
              <Icon path={icons.user} className="h-4 w-4" />
              <span className="max-w-[150px] truncate">{user?.user_metadata?.full_name || user?.email}</span>
            </button>
            <button
              onClick={onLogout}
              className="rounded-md border border-stone-300 bg-white px-3 py-2 text-sm font-bold text-stone-700 transition hover:border-red-300 hover:text-red-700"
            >
              Salir
            </button>
          </div>
        </div>

        <div className="flex w-full gap-2 overflow-x-auto rounded-lg border border-stone-200 bg-stone-50 p-1 sm:w-auto">
          <button className={itemClass(activeView === 'market')} onClick={onOpenMarket}>
            Productos
          </button>
          {canPublishProducts ? (
            <button className={itemClass(activeView === 'publish')} onClick={onOpenPublish}>
              Publicar producto
            </button>
          ) : null}
          <button className={itemClass(activeView === 'catalog')} onClick={onOpenCatalog}>
            Catálogo restaurantes
          </button>
        </div>
      </div>
    </nav>
  );
}
