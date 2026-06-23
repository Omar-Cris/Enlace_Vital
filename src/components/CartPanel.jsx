import { useState } from 'react';
import { Icon, icons } from './Icon';

const phonePattern = /^\+?\d[\d\s-]{6,}$/;

function isValidExpiry(value) {
  const match = value.match(/^(\d{2})\/(\d{2})$/);
  if (!match) return false;

  const month = Number(match[1]);
  const year = 2000 + Number(match[2]);
  if (month < 1 || month > 12) return false;

  const expiryDate = new Date(year, month);
  const now = new Date();
  return expiryDate > now;
}

export function CartPanel({
  isOpen,
  cartItems,
  total,
  onClose,
  onIncrease,
  onDecrease,
  onRemove,
  onCheckout,
}) {
  const [paymentMethod, setPaymentMethod] = useState('visa');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [yapePhone, setYapePhone] = useState('');
  const [message, setMessage] = useState('');

  if (!isOpen) return null;

  const checkout = () => {
    if (cartItems.length === 0) {
      setMessage('Agrega productos al carrito antes de comprar.');
      return;
    }

    if (paymentMethod === 'visa') {
      const digits = cardNumber.replace(/\D/g, '');
      if (digits.length < 13 || digits.length > 19) {
        setMessage('Ingresa un número de tarjeta válido.');
        return;
      }
      if (!isValidExpiry(expiry.trim())) {
        setMessage('Ingresa una fecha válida en formato MM/AA.');
        return;
      }
      if (!/^\d{3,4}$/.test(cvv.trim())) {
        setMessage('Ingresa un CVV válido de 3 o 4 dígitos.');
        return;
      }
    }

    if (paymentMethod === 'yape' && !phonePattern.test(yapePhone.trim())) {
      setMessage('Ingresa un número de celular válido para Yape.');
      return;
    }

    onCheckout(paymentMethod);
    setMessage(paymentMethod === 'visa' ? 'Compra registrada con Visa en modo prototipo.' : 'Compra registrada con Yape en modo prototipo.');
    setCardNumber('');
    setExpiry('');
    setCvv('');
    setYapePhone('');
  };

  return (
    <div className="fixed inset-0 z-50 bg-stone-950/30" onClick={onClose}>
      <aside
        className="ml-auto flex h-full w-full max-w-lg flex-col bg-white shadow-soft"
        onClick={(event) => event.stopPropagation()}
      >
        <header className="flex items-center justify-between border-b border-stone-200 px-5 py-4">
          <div>
            <p className="text-sm font-bold text-emerald-700">Carrito de compras</p>
            <h2 className="text-xl font-black text-stone-950">{cartItems.length} productos</h2>
          </div>
          <button className="rounded-md border border-stone-200 px-3 py-2 text-sm font-bold" onClick={onClose}>
            Cerrar
          </button>
        </header>

        <div className="flex-1 overflow-y-auto p-5">
          {cartItems.length > 0 ? (
            <div className="grid gap-3">
              {cartItems.map((item) => (
                <article key={item.id} className="grid grid-cols-[76px_1fr] gap-3 rounded-lg border border-stone-200 p-3">
                  <img className="h-20 w-full rounded-md object-cover" src={item.image} alt={item.name} />
                  <div className="min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-black text-stone-950">{item.name}</h3>
                        <p className="text-sm text-stone-500">Bs {item.price.toFixed(2)} / {item.unit}</p>
                      </div>
                      <button onClick={() => onRemove(item.id)} className="text-red-600">
                        <Icon path={icons.trash} className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-md border border-stone-200">
                        <button onClick={() => onDecrease(item.id)} className="grid h-9 w-9 place-items-center">
                          <Icon path={icons.minus} className="h-4 w-4" />
                        </button>
                        <span className="min-w-10 text-center text-sm font-bold">{item.cartQuantity}</span>
                        <button onClick={() => onIncrease(item.id)} className="grid h-9 w-9 place-items-center">
                          <Icon path={icons.plus} className="h-4 w-4" />
                        </button>
                      </div>
                      <span className="font-black text-emerald-800">
                        Bs {(item.price * item.cartQuantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-lg border border-dashed border-stone-300 p-8 text-center">
              <p className="font-bold text-stone-950">Tu carrito está vacío</p>
              <p className="mt-2 text-sm text-stone-500">Agrega productos desde el mercado.</p>
            </div>
          )}
        </div>

        <footer className="border-t border-stone-200 p-5">
          <div className="mb-4 flex items-center justify-between">
            <span className="font-bold text-stone-600">Total</span>
            <span className="text-2xl font-black text-stone-950">Bs {total.toFixed(2)}</span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                setPaymentMethod('visa');
                setMessage('');
              }}
              className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-md border text-sm font-bold ${
                paymentMethod === 'visa' ? 'border-emerald-700 bg-emerald-700 text-white' : 'border-stone-200 bg-white text-stone-700'
              }`}
            >
              <Icon path={icons.creditCard} className="h-4 w-4" />
              Visa
            </button>
            <button
              type="button"
              onClick={() => {
                setPaymentMethod('yape');
                setMessage('');
              }}
              className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-md border text-sm font-bold ${
                paymentMethod === 'yape' ? 'border-emerald-700 bg-emerald-700 text-white' : 'border-stone-200 bg-white text-stone-700'
              }`}
            >
              <Icon path={icons.qr} className="h-4 w-4" />
              Yape
            </button>
          </div>

          {paymentMethod === 'visa' ? (
            <div className="mt-3 grid gap-2 rounded-lg bg-stone-50 p-3">
              <input
                className="h-10 rounded-md border border-stone-300 px-3 text-sm"
                value={cardNumber}
                onChange={(event) => setCardNumber(event.target.value)}
                placeholder="Número de tarjeta"
                inputMode="numeric"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  className="h-10 rounded-md border border-stone-300 px-3 text-sm"
                  value={expiry}
                  onChange={(event) => setExpiry(event.target.value)}
                  placeholder="MM/AA"
                  inputMode="numeric"
                />
                <input
                  className="h-10 rounded-md border border-stone-300 px-3 text-sm"
                  value={cvv}
                  onChange={(event) => setCvv(event.target.value)}
                  placeholder="CVV"
                  inputMode="numeric"
                />
              </div>
            </div>
          ) : (
            <div className="mt-3 grid gap-2 rounded-lg bg-stone-50 p-3">
              <input
                className="h-10 rounded-md border border-stone-300 px-3 text-sm"
                value={yapePhone}
                onChange={(event) => setYapePhone(event.target.value)}
                placeholder="Celular Yape"
                inputMode="tel"
              />
              <p className="text-sm text-stone-600">Este flujo queda listo para conectar con un proveedor real.</p>
            </div>
          )}

          {message ? <p className="mt-3 text-sm font-semibold text-emerald-700">{message}</p> : null}

          <button
            onClick={checkout}
            className="mt-4 w-full rounded-md bg-stone-950 px-4 py-3 text-sm font-bold text-white transition hover:bg-emerald-700"
          >
            Comprar en la plataforma
          </button>
        </footer>
      </aside>
    </div>
  );
}
