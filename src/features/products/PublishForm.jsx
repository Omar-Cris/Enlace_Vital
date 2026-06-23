import { useRef, useState } from 'react';
import { Field } from '../../components/Field';
import { Icon, icons } from '../../components/Icon';
import { zones } from '../../data/catalog';

const defaultProductImage =
  'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=900&q=80';

const phonePattern = /^\+?\d[\d\s-]{6,}$/;

const emptyProductForm = {
  name: '',
  producer: '',
  zone: 'Zona Norte',
  origin: '',
  price: '',
  quantity: '',
  unit: 'kg',
  contact: '',
  image: '',
};

function validateProduct(form) {
  const price = Number(form.price);
  const quantity = Number(form.quantity);

  if (form.name.trim().length < 2) return 'Ingresa el nombre del producto.';
  if (form.producer.trim().length < 3) return 'Ingresa el nombre del productor o asociación.';
  if (!form.zone) return 'Selecciona una zona.';
  if (form.origin.trim().length < 3) return 'Ingresa el origen del producto.';
  if (!Number.isFinite(price) || price <= 0) return 'El precio debe ser mayor a 0.';
  if (!Number.isInteger(quantity) || quantity <= 0) return 'La cantidad debe ser un número entero mayor a 0.';
  if (!form.unit) return 'Selecciona una unidad.';
  if (!phonePattern.test(form.contact.trim())) return 'Ingresa un contacto válido, por ejemplo +591 70000000.';
  return '';
}

export function PublishForm({ onAdd }) {
  const [form, setForm] = useState(emptyProductForm);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState('');
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [cameraStream, setCameraStream] = useState(null);
  const galleryInputRef = useRef(null);
  const videoRef = useRef(null);

  const update = (field, value) => setForm((current) => ({ ...current, [field]: value }));

  const stopCamera = () => {
    cameraStream?.getTracks().forEach((track) => track.stop());
    setCameraStream(null);
    setIsCameraOpen(false);
  };

  const startCamera = async () => {
    setError('');

    if (!navigator.mediaDevices?.getUserMedia) {
      setError('Tu navegador no permite abrir la cámara directamente. Usa Galería para subir una foto.');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: 'environment' } },
        audio: false,
      });

      setCameraStream(stream);
      setIsCameraOpen(true);

      requestAnimationFrame(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      });
    } catch (cameraError) {
      setError('No se pudo acceder a la cámara. Revisa permisos del navegador o usa Galería.');
      console.error(cameraError);
    }
  };

  const capturePhoto = () => {
    const video = videoRef.current;
    if (!video || !video.videoWidth || !video.videoHeight) {
      setError('La cámara todavía no está lista. Intenta nuevamente.');
      return;
    }

    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    canvas.getContext('2d').drawImage(video, 0, 0);
    update('image', canvas.toDataURL('image/jpeg', 0.9));
    stopCamera();
    setError('');
  };

  const updateImage = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError('Selecciona una imagen válida.');
      event.target.value = '';
      return;
    }

    if (file.size > 3 * 1024 * 1024) {
      setError('La imagen no debe superar 3 MB.');
      event.target.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      update('image', reader.result);
      setError('');
    };
    reader.readAsDataURL(file);
    event.target.value = '';
  };

  const submit = async (event) => {
    event.preventDefault();
    const validationError = validateProduct(form);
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
        producer: form.producer.trim(),
        origin: form.origin.trim(),
        contact: form.contact.trim(),
        id: Date.now(),
        price: Number(form.price),
        quantity: Number(form.quantity),
        updated: 'Ahora',
        image: form.image || defaultProductImage,
      });

      setForm(emptyProductForm);
      stopCamera();
    } catch (saveError) {
      setError('No se pudo guardar el producto. Revisa la conexión con Supabase.');
      console.error(saveError);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <form onSubmit={submit} className="rounded-lg border border-stone-200 bg-white p-5 shadow-soft">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-stone-950">Publicar producto</h2>
          <p className="text-sm text-stone-500">Agrega disponibilidad para compradores cercanos.</p>
        </div>
        <span className="grid h-10 w-10 place-items-center rounded-md bg-emerald-100 text-emerald-800">
          <Icon path={icons.plus} />
        </span>
      </div>

      <div className="mb-4 grid gap-3">
        <div className="overflow-hidden rounded-lg border border-stone-200 bg-stone-50">
          <div className="relative aspect-[4/3] bg-stone-100">
            {isCameraOpen ? (
              <video ref={videoRef} className="h-full w-full object-cover" autoPlay playsInline muted />
            ) : form.image ? (
              <img className="h-full w-full object-cover" src={form.image} alt="Vista previa del producto" />
            ) : (
              <div className="grid h-full place-items-center px-6 text-center text-stone-500">
                <div>
                  <span className="mx-auto grid h-12 w-12 place-items-center rounded-md bg-white text-emerald-700 shadow-sm">
                    <Icon path={icons.image} />
                  </span>
                  <p className="mt-3 text-sm font-semibold">Agrega una foto del producto</p>
                </div>
              </div>
            )}
          </div>

          <div className="grid gap-2 p-3 sm:grid-cols-2">
            {isCameraOpen ? (
              <>
                <button
                  type="button"
                  onClick={capturePhoto}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-emerald-700 px-3 text-sm font-bold text-white transition hover:bg-emerald-800 focus:outline-none focus:ring-4 focus:ring-emerald-100"
                >
                  <Icon path={icons.camera} className="h-4 w-4" />
                  Capturar foto
                </button>
                <button
                  type="button"
                  onClick={stopCamera}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-stone-300 bg-white px-3 text-sm font-bold text-stone-700 transition hover:border-red-300 hover:text-red-700 focus:outline-none focus:ring-4 focus:ring-red-100"
                >
                  Cerrar cámara
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => galleryInputRef.current?.click()}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-stone-300 bg-white px-3 text-sm font-bold text-stone-700 transition hover:border-emerald-500 hover:text-emerald-800 focus:outline-none focus:ring-4 focus:ring-emerald-100"
                >
                  <Icon path={icons.image} className="h-4 w-4" />
                  Galería
                </button>
                <button
                  type="button"
                  onClick={startCamera}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-stone-950 px-3 text-sm font-bold text-white transition hover:bg-emerald-700 focus:outline-none focus:ring-4 focus:ring-emerald-200"
                >
                  <Icon path={icons.camera} className="h-4 w-4" />
                  Cámara
                </button>
              </>
            )}
          </div>

          <input ref={galleryInputRef} className="hidden" type="file" accept="image/*" onChange={updateImage} />
        </div>
      </div>

      <div className="grid gap-3">
        <Field label="Producto" value={form.name} onChange={(value) => update('name', value)} placeholder="Ej. Zanahoria" />
        <Field label="Productor" value={form.producer} onChange={(value) => update('producer', value)} placeholder="Nombre o asociación" />
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="grid gap-1.5 text-sm font-semibold text-stone-700">
            Zona
            <select
              className="h-11 rounded-md border border-stone-300 bg-white px-3 text-stone-900 outline-none transition hover:border-stone-400 focus:border-emerald-600 focus:ring-4 focus:ring-emerald-100"
              value={form.zone}
              onChange={(event) => update('zone', event.target.value)}
            >
              {zones.slice(1).map((zone) => (
                <option key={zone}>{zone}</option>
              ))}
            </select>
          </label>
          <Field label="Origen" value={form.origin} onChange={(value) => update('origin', value)} placeholder="Comunidad / municipio" />
        </div>
        <div className="grid gap-3 sm:grid-cols-[1fr_1fr_110px]">
          <Field label="Precio Bs" type="number" min="0" value={form.price} onChange={(value) => update('price', value)} placeholder="0.00" />
          <Field label="Cantidad" type="number" min="0" value={form.quantity} onChange={(value) => update('quantity', value)} placeholder="0" />
          <label className="grid gap-1.5 text-sm font-semibold text-stone-700">
            Unidad
            <select
              className="h-11 rounded-md border border-stone-300 bg-white px-3 text-stone-900 outline-none transition hover:border-stone-400 focus:border-emerald-600 focus:ring-4 focus:ring-emerald-100"
              value={form.unit}
              onChange={(event) => update('unit', event.target.value)}
            >
              <option>kg</option>
              <option>unidad</option>
              <option>caja</option>
              <option>arroba</option>
            </select>
          </label>
        </div>
        <Field label="Contacto" value={form.contact} onChange={(value) => update('contact', value)} placeholder="+591 70000000" />
      </div>

      {error ? (
        <p className="mt-4 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm font-semibold text-red-700">
          {error}
        </p>
      ) : null}

      <button
        disabled={isSaving}
        className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-md bg-emerald-700 px-4 py-3 text-sm font-bold text-white transition hover:bg-emerald-800 focus:outline-none focus:ring-4 focus:ring-emerald-200 disabled:cursor-not-allowed disabled:bg-stone-400"
      >
        <Icon path={icons.plus} className="h-4 w-4" />
        {isSaving ? 'Guardando...' : 'Publicar disponibilidad'}
      </button>
    </form>
  );
}
