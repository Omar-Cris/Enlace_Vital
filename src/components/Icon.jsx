export const icons = {
  search: 'm21 21-4.35-4.35m1.35-5.65a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z',
  map: 'M9 18 3 21V6l6-3 6 3 6-3v15l-6 3-6-3Zm0 0V3m6 18V6',
  plus: 'M12 5v14m-7-7h14',
  minus: 'M5 12h14',
  mail: 'M4 6h16v12H4V6Zm0 0 8 7 8-7',
  lock: 'M7 11V8a5 5 0 0 1 10 0v3M6 11h12v10H6V11Zm6 4v2',
  login: 'M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M10 17l5-5-5-5m5 5H3',
  user: 'M20 21a8 8 0 0 0-16 0m12-13a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
  trash: 'M4 7h16m-10 4v6m4-6v6M6 7l1 14h10l1-14M9 7V4h6v3',
  creditCard: 'M3 6h18v12H3V6Zm0 4h18M7 15h3',
  qr: 'M4 4h6v6H4V4Zm10 0h6v6h-6V4ZM4 14h6v6H4v-6Zm10 0h2m4 0v2m-6 2h6m-2-4v6',
  phone: 'M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07A19.5 19.5 0 0 1 5.15 12.8 19.8 19.8 0 0 1 2.08 4.18 2 2 0 0 1 4.06 2h3a2 2 0 0 1 2 1.72c.12.9.32 1.77.59 2.61a2 2 0 0 1-.45 2.11L7.93 9.71a16 16 0 0 0 6.36 6.36l1.27-1.27a2 2 0 0 1 2.11-.45c.84.27 1.72.47 2.61.59A2 2 0 0 1 22 16.92Z',
  leaf: 'M5 21c8 0 14-6 14-14V3h-4C7 3 3 9 3 15c0 2 1 4 2 6Zm0 0c0-5 4-9 10-11',
  clock: 'M12 7v5l3 2m6-2a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z',
  image: 'M4 5h16v14H4V5Zm3 10 3-3 2 2 3-4 2 5M8 9h.01',
  camera: 'M4 8h4l2-3h4l2 3h4v11H4V8Zm8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z',
  store: 'M4 10h16l-1-5H5l-1 5Zm1 0v9h14v-9M8 14h4v5',
  shoppingBag: 'M6 8h12l-1 13H7L6 8Zm3 0a3 3 0 0 1 6 0',
  utensils: 'M4 3v8m3-8v8M5.5 11v10M14 3v18m0-18c3 2 5 5 5 8 0 2-1 3-3 3h-2',
};

export function Icon({ path, className = 'h-5 w-5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d={path} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
