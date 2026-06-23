import { Icon, icons } from '../../components/Icon';
import { Logo } from '../../components/Logo';
import { Metric } from '../../components/Metric';
import { zones } from '../../data/catalog';
import { ProductCard } from './ProductCard';

export function MarketView({
  isActive,
  filteredProducts,
  products,
  query,
  setQuery,
  zone,
  setZone,
  totalQuantity,
  onAddToCart,
  canDeleteProduct = () => false,
  onDeleteProduct,
}) {
  return (
    <>
      <section className={`${isActive ? 'block' : 'hidden'} border-b border-stone-200 bg-white`}>
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-7 lg:grid-cols-[1fr_430px] lg:px-8">
          <div className="flex min-h-[430px] flex-col justify-between gap-8">
            <header className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Logo className="h-12 w-12" />
                <div>
                  <h1 className="text-2xl font-black text-stone-950 sm:text-3xl">Enlace Vital</h1>
                  <p className="text-sm font-medium text-stone-500">Mercado directo por zona</p>
                </div>
              </div>
              <div className="inline-flex items-center gap-2 rounded-md border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm font-bold text-emerald-800">
                <span className="h-2 w-2 rounded-full bg-emerald-600"></span>
                Actualización en tiempo real
              </div>
            </header>

            <div className="max-w-3xl">
              <p className="mb-3 inline-flex items-center gap-2 rounded-md bg-amber-100 px-3 py-1 text-sm font-bold text-amber-900">
                <Icon path={icons.map} className="h-4 w-4" />
                Productores y compradores cercanos
              </p>
              <h2 className="text-4xl font-black leading-tight text-stone-950 sm:text-5xl">
                Encuentra productos disponibles cerca de tu zona.
              </h2>
              <p className="mt-4 max-w-2xl text-lg leading-8 text-stone-600">
                Consulta precio, cantidad y origen; agrega productos al carrito y compra dentro de la plataforma.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <Metric label="Productos visibles" value={filteredProducts.length} />
              <Metric label="Cantidad total" value={totalQuantity} tone="amber" />
              <Metric label="Zonas activas" value={new Set(products.map((product) => product.zone)).size} tone="stone" />
            </div>
          </div>

          <div className="relative min-h-[430px] overflow-hidden rounded-lg bg-stone-900 shadow-soft">
            <img
              className="absolute inset-0 h-full w-full object-cover opacity-75"
              src="https://images.unsplash.com/photo-1488459716781-31db52582fe9?auto=format&fit=crop&w=1100&q=85"
              alt="Productos agrícolas frescos"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/30 to-transparent"></div>
            <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
              <div className="grid gap-3 rounded-lg bg-white/95 p-4 text-stone-900 backdrop-blur">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-bold">Mapa de disponibilidad</span>
                  <Icon path={icons.clock} className="h-5 w-5 text-emerald-700" />
                </div>
                <div className="grid grid-cols-5 gap-2">
                  {zones.slice(1).map((item, index) => (
                    <button
                      key={item}
                      onClick={() => setZone(item)}
                      className={`h-16 rounded-md border text-xs font-bold transition ${
                        zone === item
                          ? 'border-emerald-700 bg-emerald-700 text-white'
                          : 'border-stone-200 bg-stone-50 text-stone-700 hover:border-emerald-400'
                      }`}
                    >
                      {item.replace('Zona ', '')}
                      <span className="mx-auto mt-1 block h-2 w-2 rounded-full bg-amber-400" style={{ opacity: 0.45 + index * 0.1 }}></span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={`${isActive ? 'grid' : 'hidden'} mx-auto max-w-7xl gap-6 px-4 py-6 lg:grid-cols-[340px_1fr] lg:px-8`}>
        <aside className="space-y-6">
          <div className="rounded-lg border border-stone-200 bg-white p-5 shadow-sm">
            <h2 className="mb-4 text-xl font-bold text-stone-950">Buscar por ubicación</h2>
            <label className="relative block">
              <Icon path={icons.search} className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-stone-400" />
              <input
                className="h-12 w-full rounded-md border border-stone-300 pl-10 pr-3 text-stone-900 outline-none transition placeholder:text-stone-400 hover:border-stone-400 focus:border-emerald-600 focus:ring-4 focus:ring-emerald-100"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Producto, productor u origen"
              />
            </label>
            <div className="mt-4 grid grid-cols-2 gap-2">
              {zones.map((item) => (
                <button
                  key={item}
                  onClick={() => setZone(item)}
                  className={`min-h-11 rounded-md border px-3 text-sm font-bold transition ${
                    zone === item
                      ? 'border-emerald-700 bg-emerald-700 text-white'
                      : 'border-stone-200 bg-white text-stone-700 hover:border-emerald-400'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </aside>

        <section className="min-w-0">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-2xl font-black text-stone-950">Productos disponibles</h2>
              <p className="text-sm text-stone-500">
                {filteredProducts.length} resultados para {zone.toLowerCase()}
              </p>
            </div>
            <button
              onClick={() => {
                setQuery('');
                setZone('Todas las zonas');
              }}
              className="rounded-md border border-stone-300 bg-white px-4 py-2 text-sm font-bold text-stone-700 transition hover:border-emerald-500 hover:text-emerald-800 focus:outline-none focus:ring-4 focus:ring-emerald-100"
            >
              Limpiar filtros
            </button>
          </div>

          <div className="grid gap-4">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  canDelete={canDeleteProduct(product)}
                  onAddToCart={onAddToCart}
                  onDelete={onDeleteProduct}
                />
              ))
            ) : (
              <div className="rounded-lg border border-dashed border-stone-300 bg-white p-8 text-center">
                <h3 className="text-lg font-bold text-stone-950">No hay productos para esta búsqueda</h3>
                <p className="mt-2 text-stone-500">Prueba otra zona o publica una nueva disponibilidad.</p>
              </div>
            )}
          </div>
        </section>
      </section>
    </>
  );
}
