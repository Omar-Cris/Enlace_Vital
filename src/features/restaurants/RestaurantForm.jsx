import { useState } from 'react';
import { Field } from '../../components/Field';
import { Icon, icons } from '../../components/Icon';
import { cochabambaDistricts } from '../../data/catalog';

const phonePattern = /^\+?\d[\d\s-]{6,}$/;

const emptyRestaurantForm = {
  name: '',
  district: 'Centro',
  cuisine: '',
  address: '',
  contact: '',
};

function validateRestaurant(form) {
  if (form.name.trim().length < 3) return 'Ingresa el nombre del restaurante.';
  if (!form.district) return 'Selecciona una zona.';
  if (form.cuisine.trim().length < 3) return 'Ingresa el tipo de cocina.';
  if (form.address.trim().length < 6) return 'Ingresa una dirección o referencia más clara.';
  if (!phonePattern.test(form.contact.trim())) return 'Ingresa un contacto válido, por ejemplo +591 70000000.';
  return '';
}

export function RestaurantForm({ onAdd }) {
  const [form, setForm] = useState(emptyRestaurantForm);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState('');

  const update = (field, value) => setForm((current) => ({ ...current, [field]: value }));

  const submit = async (event) => {
    event.preventDefault();
    const validationError = validateRestaurant(form);
    if (validationError) {
      setError(validationError);
      return;
    }

    setIsSaving(true);
    setError('');

    try {
      await onAdd({
        ...form,
        name: form.name.trim(),
        cuisine: form.cuisine.trim(),
        address: form.address.trim(),
        contact: form.contact.trim(),
        id: Date.now(),
        status: 'Nuevo',
        image:
          'https://images.unsplash.com/photo-1508424757105-b6d5ad9329d0?auto=format&fit=crop&w=900&q=80',
      });

      setForm(emptyRestaurantForm);
    } catch (saveError) {
      setError('No se pudo guardar el restaurante. Revisa la conexión con Supabase.');
      console.error(saveError);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <form id="publicar-producto" onSubmit={submit} className="rounded-lg border border-stone-200 bg-white p-5 shadow-soft">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-stone-950">Agregar restaurante</h2>
          <p className="text-sm text-stone-500">Registra nuevos aliados del catálogo de Cochabamba.</p>
        </div>
        <span className="grid h-10 w-10 place-items-center rounded-md bg-amber-100 text-amber-900">
          <Icon path={icons.store} />
        </span>
      </div>

      <div className="grid gap-3">
        <Field label="Restaurante" value={form.name} onChange={(value) => update('name', value)} placeholder="Ej. Cocina del Valle" />
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="grid gap-1.5 text-sm font-semibold text-stone-700">
            Zona
            <select
              className="h-11 rounded-md border border-stone-300 bg-white px-3 text-stone-900 outline-none transition hover:border-stone-400 focus:border-emerald-600 focus:ring-4 focus:ring-emerald-100"
              value={form.district}
              onChange={(event) => update('district', event.target.value)}
            >
              {cochabambaDistricts.slice(1).map((district) => (
                <option key={district}>{district}</option>
              ))}
            </select>
          </label>
          <Field label="Tipo de cocina" value={form.cuisine} onChange={(value) => update('cuisine', value)} placeholder="Tradicional, fusión..." />
        </div>
        <Field label="Dirección" value={form.address} onChange={(value) => update('address', value)} placeholder="Av., calle o referencia" />
        <Field label="Contacto" value={form.contact} onChange={(value) => update('contact', value)} placeholder="+591 70000000" />
      </div>

      {error ? (
        <p className="mt-4 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm font-semibold text-red-700">
          {error}
        </p>
      ) : null}

      <button
        disabled={isSaving}
        className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-md bg-amber-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-amber-700 focus:outline-none focus:ring-4 focus:ring-amber-200 disabled:cursor-not-allowed disabled:bg-stone-400"
      >
        <Icon path={icons.plus} className="h-4 w-4" />
        {isSaving ? 'Guardando...' : 'Agregar al catálogo'}
      </button>
    </form>
  );
}
