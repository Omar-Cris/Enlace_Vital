import { useState } from 'react';
import { Icon, icons } from './Icon';

const roleLabels = {
  producer: 'Productor',
  mayorista: 'Mayorista',
  minorista: 'Minorista',
  restaurant_owner: 'Dueño de restaurante',
};

const roles = [
  { value: 'producer', label: 'Productor' },
  { value: 'mayorista', label: 'Mayorista' },
  { value: 'minorista', label: 'Minorista' },
  { value: 'restaurant_owner', label: 'Dueño de restaurante' },
];

const roleValues = roles.map((role) => role.value);

export function ProfilePanel({ isOpen, user, userRole, onClose, onSaveProfile, onLogout }) {
  const [fullName, setFullName] = useState(user?.user_metadata?.full_name || '');
  const [role, setRole] = useState(userRole);
  const [message, setMessage] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  if (!isOpen) return null;

  const save = async (event) => {
    event.preventDefault();
    setMessage('');

    if (fullName.trim().length < 3) {
      setMessage('Ingresa un nombre de al menos 3 caracteres.');
      return;
    }

    if (!roleValues.includes(role)) {
      setMessage('Selecciona un tipo de usuario válido.');
      return;
    }

    setIsSaving(true);

    try {
      await onSaveProfile({ fullName: fullName.trim(), role });
      setMessage('Perfil actualizado.');
    } catch (error) {
      setMessage(error.message || 'No se pudo actualizar el perfil.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-stone-950/30" onClick={onClose}>
      <aside
        className="ml-auto flex h-full w-full max-w-md flex-col bg-white shadow-soft"
        onClick={(event) => event.stopPropagation()}
      >
        <header className="flex items-center justify-between border-b border-stone-200 px-5 py-4">
          <div>
            <p className="text-sm font-bold text-emerald-700">Perfil de usuario</p>
            <h2 className="text-xl font-black text-stone-950">{fullName || user?.email}</h2>
          </div>
          <button className="rounded-md border border-stone-200 px-3 py-2 text-sm font-bold" onClick={onClose}>
            Cerrar
          </button>
        </header>

        <form onSubmit={save} className="grid gap-4 overflow-y-auto p-5">
          <div className="grid place-items-center rounded-lg bg-emerald-50 p-5">
            <span className="grid h-16 w-16 place-items-center rounded-full bg-emerald-700 text-white">
              <Icon path={icons.user} className="h-8 w-8" />
            </span>
            <p className="mt-3 text-sm font-bold text-emerald-800">{roleLabels[userRole] ?? 'Usuario'}</p>
          </div>

          <InfoRow label="Correo" value={user?.email} />
          <InfoRow label="ID de usuario" value={user?.id} />
          <InfoRow label="Rol actual" value={roleLabels[userRole] ?? userRole} />

          <label className="grid gap-1.5 text-sm font-semibold text-stone-700">
            Nombre completo
            <input
              className="h-11 rounded-md border border-stone-300 px-3 outline-none focus:border-emerald-600 focus:ring-4 focus:ring-emerald-100"
              value={fullName}
              onChange={(event) => setFullName(event.target.value)}
              placeholder="Tu nombre"
            />
          </label>

          <label className="grid gap-1.5 text-sm font-semibold text-stone-700">
            Tipo de usuario
            <select
              className="h-11 rounded-md border border-stone-300 bg-white px-3 outline-none focus:border-emerald-600 focus:ring-4 focus:ring-emerald-100"
              value={role}
              onChange={(event) => setRole(event.target.value)}
            >
              {roles.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
          </label>

          {message ? (
            <p className="rounded-md border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm font-semibold text-emerald-800">
              {message}
            </p>
          ) : null}

          <button
            disabled={isSaving}
            className="rounded-md bg-emerald-700 px-4 py-3 text-sm font-bold text-white transition hover:bg-emerald-800 disabled:bg-stone-400"
          >
            {isSaving ? 'Guardando...' : 'Guardar cambios'}
          </button>

          <div className="rounded-lg border border-red-200 bg-red-50 p-4">
            <h3 className="font-black text-red-900">Eliminar cuenta</h3>
            <p className="mt-1 text-sm leading-6 text-red-700">
              Para borrar la cuenta real de Supabase se necesita una función segura del servidor. Por ahora puedes cerrar
              sesión y luego conectar una Edge Function de eliminación.
            </p>
            <button
              type="button"
              onClick={onLogout}
              className="mt-3 inline-flex items-center gap-2 rounded-md border border-red-300 bg-white px-3 py-2 text-sm font-bold text-red-700"
            >
              <Icon path={icons.trash} className="h-4 w-4" />
              Cerrar sesión
            </button>
          </div>
        </form>
      </aside>
    </div>
  );
}

function InfoRow({ label, value }) {
  return (
    <div className="rounded-md bg-stone-50 px-3 py-2">
      <p className="text-xs font-bold uppercase text-stone-400">{label}</p>
      <p className="mt-1 break-words text-sm font-semibold text-stone-800">{value || 'No registrado'}</p>
    </div>
  );
}
