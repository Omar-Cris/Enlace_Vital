import { Info } from '../../components/Info';

export function RestaurantCard({ restaurant }) {
  return (
    <article className="overflow-hidden rounded-lg border border-stone-200 bg-white shadow-sm transition hover:border-amber-200 hover:shadow-soft">
      <div className="relative">
        <img className="h-40 w-full object-cover" src={restaurant.image} alt={restaurant.name} />
        <span className="absolute left-3 top-3 rounded-md bg-white/95 px-3 py-1 text-xs font-bold text-amber-900 shadow-sm">
          {restaurant.status}
        </span>
      </div>
      <div className="grid gap-4 p-4">
        <div className="min-w-0">
          <h3 className="text-lg font-black leading-tight text-stone-950">{restaurant.name}</h3>
          <p className="text-sm font-semibold text-emerald-700">{restaurant.cuisine}</p>
        </div>

        <dl className="grid gap-3 text-sm">
          <Info label="Zona" value={restaurant.district} />
          <Info label="Dirección" value={restaurant.address} />
          <Info label="Contacto" value={restaurant.contact} />
        </dl>
      </div>
    </article>
  );
}
