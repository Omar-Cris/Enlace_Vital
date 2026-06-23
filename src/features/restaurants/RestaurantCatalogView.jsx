import { Icon, icons } from '../../components/Icon';
import { cochabambaDistricts } from '../../data/catalog';
import { RestaurantCard } from './RestaurantCard';
import { RestaurantForm } from './RestaurantForm';

export function RestaurantCatalogView({
  isActive,
  canManageRestaurants,
  filteredRestaurants,
  restaurantQuery,
  setRestaurantQuery,
  restaurantDistrict,
  setRestaurantDistrict,
  onAddRestaurant,
}) {
  return (
    <section className={`${isActive ? 'block' : 'hidden'} bg-white`}>
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 lg:grid-cols-[340px_1fr] lg:px-8">
        <aside className="space-y-6">
          <div className="rounded-lg border border-stone-200 bg-stone-50 p-5 shadow-sm">
            <div className="mb-4 flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-md bg-stone-950 text-white">
                <Icon path={icons.utensils} />
              </span>
              <div>
                <h2 className="text-xl font-bold text-stone-950">Restaurantes afiliados</h2>
                <p className="text-sm text-stone-500">Catálogo de aliados en Cochabamba.</p>
              </div>
            </div>

            <label className="relative block">
              <Icon path={icons.search} className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-stone-400" />
              <input
                className="h-12 w-full rounded-md border border-stone-300 bg-white pl-10 pr-3 text-stone-900 outline-none transition placeholder:text-stone-400 hover:border-stone-400 focus:border-emerald-600 focus:ring-4 focus:ring-emerald-100"
                value={restaurantQuery}
                onChange={(event) => setRestaurantQuery(event.target.value)}
                placeholder="Restaurante, zona o cocina"
              />
            </label>

            <div className="mt-4 grid grid-cols-2 gap-2">
              {cochabambaDistricts.map((district) => (
                <button
                  key={district}
                  onClick={() => setRestaurantDistrict(district)}
                  className={`min-h-11 rounded-md border px-3 text-sm font-bold transition ${
                    restaurantDistrict === district
                      ? 'border-stone-950 bg-stone-950 text-white'
                      : 'border-stone-200 bg-white text-stone-700 hover:border-amber-500'
                  }`}
                >
                  {district}
                </button>
              ))}
            </div>
          </div>

          {canManageRestaurants ? (
            <RestaurantForm onAdd={onAddRestaurant} />
          ) : (
            <div className="rounded-lg border border-amber-200 bg-amber-50 p-5 text-sm font-semibold text-amber-900">
              Solo los dueños de restaurante pueden agregar un restaurante al catálogo.
            </div>
          )}
        </aside>

        <section className="min-w-0">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-2xl font-black text-stone-950">Catálogo de restaurantes de Cochabamba</h2>
              <p className="text-sm text-stone-500">
                {filteredRestaurants.length} afiliados visibles
                {restaurantDistrict !== 'Todos' ? ` en ${restaurantDistrict}` : ' en todo Cochabamba'}
              </p>
            </div>
            <button
              onClick={() => {
                setRestaurantQuery('');
                setRestaurantDistrict('Todos');
              }}
              className="rounded-md border border-stone-300 bg-white px-4 py-2 text-sm font-bold text-stone-700 transition hover:border-amber-500 hover:text-amber-700 focus:outline-none focus:ring-4 focus:ring-amber-100"
            >
              Limpiar catálogo
            </button>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {filteredRestaurants.length > 0 ? (
              filteredRestaurants.map((restaurant) => (
                <RestaurantCard key={restaurant.id} restaurant={restaurant} />
              ))
            ) : (
              <div className="rounded-lg border border-dashed border-stone-300 bg-stone-50 p-8 text-center md:col-span-2 xl:col-span-3">
                <h3 className="text-lg font-bold text-stone-950">No hay restaurantes para esta búsqueda</h3>
                <p className="mt-2 text-stone-500">Prueba otra zona o agrega un nuevo restaurante afiliado.</p>
              </div>
            )}
          </div>
        </section>
      </div>
    </section>
  );
}
