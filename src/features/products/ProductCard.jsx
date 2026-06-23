import { Icon, icons } from '../../components/Icon';
import { Info } from '../../components/Info';

export function ProductCard({ product, canDelete = false, onAddToCart, onDelete }) {
  return (
    <article className="grid overflow-hidden rounded-lg border border-stone-200 bg-white shadow-sm transition hover:border-emerald-200 hover:shadow-soft sm:grid-cols-[190px_1fr]">
      <div className="relative h-48 sm:h-full">
        <img className="h-full w-full object-cover" src={product.image} alt={product.name} />
        <span className="absolute left-3 top-3 rounded-md bg-white/95 px-2.5 py-1 text-xs font-black text-emerald-800 shadow-sm">
          Bs {product.price.toFixed(2)}
        </span>
      </div>
      <div className="flex min-w-0 flex-col gap-4 p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="text-xl font-black leading-tight text-stone-950">{product.name}</h3>
            <p className="text-sm font-medium text-stone-600">{product.producer}</p>
          </div>
          <span className="rounded-md bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
            {product.updated}
          </span>
        </div>

        <dl className="grid grid-cols-2 gap-3 text-sm md:grid-cols-4">
          <Info label="Precio" value={`Bs ${product.price.toFixed(2)} / ${product.unit}`} />
          <Info label="Cantidad" value={`${product.quantity} ${product.unit}`} />
          <Info label="Zona" value={product.zone} />
          <Info label="Origen" value={product.origin} />
        </dl>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-stone-100 pt-4">
          <span className="inline-flex items-center gap-2 text-sm font-semibold text-stone-700">
            <Icon path={icons.map} className="h-4 w-4 text-emerald-700" />
            Disponible cerca de compradores de {product.zone.replace('Zona ', '')}
          </span>
          <div className="flex flex-wrap gap-2">
            {canDelete ? (
              <button
                type="button"
                onClick={() => onDelete(product)}
                className="inline-flex items-center gap-2 rounded-md border border-red-200 bg-red-50 px-4 py-2 text-sm font-bold text-red-700 transition hover:border-red-300 hover:bg-red-100 focus:outline-none focus:ring-4 focus:ring-red-100"
              >
                <Icon path={icons.trash} className="h-4 w-4" />
                Eliminar
              </button>
            ) : null}
            <button
              type="button"
              onClick={() => onAddToCart(product)}
              className="inline-flex items-center gap-2 rounded-md bg-stone-950 px-4 py-2 text-sm font-bold text-white transition hover:bg-emerald-700 focus:outline-none focus:ring-4 focus:ring-emerald-200"
            >
              <Icon path={icons.shoppingBag} className="h-4 w-4" />
              Agregar al carrito
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
