import { useState } from 'react';
import { Icon, icons } from '../../components/Icon';
import logoImage from '../../public/asest/WhatsApp Image 2026-06-20 at 14.59.26.jpeg';
import { signIn, signUp } from '../../services/authService';

const generalRoles = [
  { value: 'mayorista', label: 'Mayorista' },
  { value: 'minorista', label: 'Minorista' },
  { value: 'restaurant_owner', label: 'Dueño de restaurante' },
];

const roleValues = ['producer', ...generalRoles.map((role) => role.value)];
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function AuthView({ onAuth }) {
  const [mode, setMode] = useState('login');
  const [registerType, setRegisterType] = useState('producer');
  const [generalRole, setGeneralRole] = useState('minorista');
  const [form, setForm] = useState({ fullName: '', email: '', password: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState('');

  const update = (field, value) => setForm((current) => ({ ...current, [field]: value }));

  const submit = async (event) => {
    event.preventDefault();
    setMessage('');

    const normalizedForm = {
      ...form,
      fullName: form.fullName.trim(),
      email: form.email.trim().toLowerCase(),
    };

    if (!emailPattern.test(normalizedForm.email)) {
      setMessage('Ingresa un correo válido, por ejemplo nombre@gmail.com.');
      return;
    }

    if (normalizedForm.password.length < 6) {
      setMessage('La contraseña debe tener al menos 6 caracteres.');
      return;
    }

    const role = registerType === 'producer' ? 'producer' : generalRole;

    if (mode === 'register' && normalizedForm.fullName.length < 3) {
      setMessage('Ingresa tu nombre completo con al menos 3 caracteres.');
      return;
    }

    if (mode === 'register' && !roleValues.includes(role)) {
      setMessage('Selecciona un tipo de usuario válido.');
      return;
    }

    setIsSubmitting(true);

    try {
      if (mode === 'login') {
        const session = await signIn(normalizedForm);
        onAuth(session);
        return;
      }

      const session = await signUp({ ...normalizedForm, role });

      if (session.pendingConfirmation) {
        setMessage('Registro creado. Revisa tu correo para confirmar la cuenta antes de iniciar sesión.');
        setMode('login');
        return;
      }

      onAuth(session);
    } catch (error) {
      setMessage(error.message || 'No se pudo completar la acción.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#edf6ee] px-4 py-6 text-stone-900 sm:px-6 lg:px-8">
      <section className="mx-auto grid min-h-[calc(100vh-3rem)] max-w-7xl overflow-hidden rounded-lg bg-white shadow-soft lg:grid-cols-[1.05fr_0.95fr]">
        <section className="relative flex min-h-[520px] flex-col justify-between overflow-hidden bg-stone-100 px-7 py-8 sm:px-10">
          <img
            className="absolute inset-0 h-full w-full object-cover"
            src="https://images.unsplash.com/photo-1488459716781-31db52582fe9?auto=format&fit=crop&w=1400&q=85"
            alt=""
          />
          <div className="absolute inset-0 bg-white/65"></div>
          <div className="absolute bottom-0 left-0 h-56 w-56 rounded-tr-full bg-emerald-700/70"></div>
          <div className="absolute right-0 top-0 h-72 w-36 rounded-bl-full bg-emerald-800/70"></div>

          <div className="relative max-w-md">
            <img className="h-auto w-72 max-w-full object-contain" src={logoImage} alt="Enlace Vital" />
          </div>

          <div className="relative max-w-xl">
            <h1 className="text-3xl font-black leading-tight text-emerald-950 sm:text-4xl">
              Conecta productores, compradores y restaurantes en un solo{' '}
              <span className="text-emerald-700">mercado local.</span>
            </h1>
            <div className="mt-6 h-0.5 w-20 bg-orange-500"></div>
            <p className="mt-6 max-w-md text-base leading-7 text-stone-700">
              Publica, descubre y adquiere productos frescos de tu comunidad. Apoya lo local, impulsa lo nuestro.
            </p>
          </div>

          <div className="relative grid gap-3 rounded-lg bg-white/95 p-4 shadow-soft backdrop-blur sm:grid-cols-3">
            <InfoPill icon={icons.phone} title="Productores" text="Publica tus productos" />
            <InfoPill icon={icons.shoppingBag} title="Compradores" text="Encuentra productos frescos" />
            <InfoPill icon={icons.store} title="Restaurantes" text="Conecta con productores" />
          </div>
        </section>

        <form onSubmit={submit} className="grid content-center gap-6 px-6 py-8 sm:px-12 lg:px-16">
          <div className="flex justify-end">
            <span className="inline-flex items-center gap-2 rounded-md border border-stone-200 bg-white px-4 py-2 text-sm font-bold text-stone-700 shadow-sm">
              <Icon path={icons.map} className="h-4 w-4" />
              ES
            </span>
          </div>

          <div className="text-center">
            <h2 className="text-3xl font-black text-emerald-950">
              {mode === 'login' ? 'Bienvenido de nuevo' : 'Crea tu cuenta'}
              <Icon path={icons.leaf} className="ml-2 inline h-6 w-6 text-emerald-700" />
            </h2>
            <p className="mt-3 text-base text-stone-500">
              {mode === 'login'
                ? 'Inicia sesión para continuar en Enlace Vital'
                : 'Selecciona tu tipo de cuenta para unirte a Enlace Vital'}
            </p>
          </div>

          {mode === 'register' ? (
            <>
              <div className="grid grid-cols-2 gap-2 rounded-lg border border-stone-200 bg-stone-50 p-1">
                <button
                  type="button"
                  onClick={() => setRegisterType('producer')}
                  className={`min-h-11 rounded-md px-3 text-sm font-bold transition ${
                    registerType === 'producer' ? 'bg-emerald-700 text-white shadow-sm' : 'text-stone-700 hover:bg-white'
                  }`}
                >
                  Productor
                </button>
                <button
                  type="button"
                  onClick={() => setRegisterType('general')}
                  className={`min-h-11 rounded-md px-3 text-sm font-bold transition ${
                    registerType === 'general' ? 'bg-stone-950 text-white shadow-sm' : 'text-stone-700 hover:bg-white'
                  }`}
                >
                  General
                </button>
              </div>

              {registerType === 'general' ? (
                <label className="grid gap-2 text-sm font-semibold text-stone-800">
                  Tipo de usuario
                  <select
                    className="h-14 rounded-md border border-stone-300 bg-white px-4 text-stone-900 outline-none transition hover:border-stone-400 focus:border-emerald-600 focus:ring-4 focus:ring-emerald-100"
                    value={generalRole}
                    onChange={(event) => setGeneralRole(event.target.value)}
                  >
                    {generalRoles.map((role) => (
                      <option key={role.value} value={role.value}>
                        {role.label}
                      </option>
                    ))}
                  </select>
                </label>
              ) : null}

              <AuthField
                label="Nombre completo"
                value={form.fullName}
                onChange={(value) => update('fullName', value)}
                placeholder="Tu nombre"
                icon={icons.user}
              />
            </>
          ) : null}

          <AuthField
            label="Correo electrónico"
            type="email"
            value={form.email}
            onChange={(value) => update('email', value)}
            placeholder="nombre@gmail.com"
            icon={icons.mail}
          />

          <AuthField
            label="Contraseña"
            type="password"
            value={form.password}
            onChange={(value) => update('password', value)}
            placeholder="Mínimo 6 caracteres"
            icon={icons.lock}
          />

          <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
            <label className="inline-flex items-center gap-2 text-stone-600">
              <input className="h-4 w-4 accent-emerald-700" type="checkbox" defaultChecked />
              Recordarme
            </label>
            <button type="button" className="font-semibold text-emerald-800 hover:text-emerald-900">
              ¿Olvidaste tu contraseña?
            </button>
          </div>

          {message ? (
            <p className="rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-sm font-semibold text-amber-900">
              {message}
            </p>
          ) : null}

          <button
            disabled={isSubmitting}
            className="inline-flex min-h-14 items-center justify-center gap-2 rounded-md bg-emerald-700 px-4 text-base font-bold text-white shadow-sm transition hover:bg-emerald-800 focus:outline-none focus:ring-4 focus:ring-emerald-100 disabled:cursor-not-allowed disabled:bg-stone-400"
          >
            <Icon path={icons.login} className="h-5 w-5" />
            {isSubmitting ? 'Procesando...' : mode === 'login' ? 'Entrar' : 'Registrarme'}
          </button>

          <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-4 text-sm text-stone-400">
            <span className="h-px bg-stone-200"></span>
            <span>o continúa con</span>
            <span className="h-px bg-stone-200"></span>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <SocialButton label="Google" mark="G" />
            <SocialButton label="Facebook" mark="f" />
            <SocialButton label="Apple" mark="A" />
          </div>

          <div className="flex justify-center gap-2 text-sm">
            <span className="text-stone-500">{mode === 'login' ? '¿No tienes cuenta?' : '¿Ya tienes cuenta?'}</span>
            <button
              type="button"
              onClick={() => {
                setMode(mode === 'login' ? 'register' : 'login');
                setMessage('');
              }}
              className="font-bold text-emerald-800 hover:text-emerald-900"
            >
              {mode === 'login' ? 'Crear una cuenta' : 'Iniciar sesión'}
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}

function AuthField({ label, value, onChange, icon, type = 'text', placeholder }) {
  return (
    <label className="grid gap-2 text-sm font-semibold text-stone-800">
      {label}
      <span className="relative block">
        <Icon path={icon} className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-stone-500" />
        <input
          className="h-14 w-full rounded-md border border-stone-300 bg-white pl-12 pr-4 text-base text-stone-900 outline-none transition placeholder:text-stone-400 hover:border-stone-400 focus:border-emerald-600 focus:ring-4 focus:ring-emerald-100"
          type={type}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
        />
      </span>
    </label>
  );
}

function InfoPill({ icon, title, text }) {
  return (
    <div className="flex items-center gap-3">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-emerald-100 text-emerald-800">
        <Icon path={icon} className="h-5 w-5" />
      </span>
      <span>
        <span className="block text-sm font-black text-stone-950">{title}</span>
        <span className="block text-xs leading-5 text-stone-500">{text}</span>
      </span>
    </div>
  );
}

function SocialButton({ label, mark }) {
  return (
    <button
      type="button"
      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-stone-200 bg-white px-3 text-sm font-bold text-stone-700 transition hover:border-emerald-200 hover:text-emerald-800"
    >
      <span className="text-lg font-black text-emerald-700">{mark}</span>
      {label}
    </button>
  );
}
