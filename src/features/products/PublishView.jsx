import { PublishForm } from './PublishForm';

export function PublishView({ isActive, onAddProduct }) {
  return (
    <section className={`${isActive ? 'block' : 'hidden'} bg-stone-50`}>
      <div className="mx-auto grid min-h-[calc(100vh-73px)] max-w-xl place-items-center px-4 py-8 lg:px-8">
        <PublishForm onAdd={onAddProduct} />
      </div>
    </section>
  );
}
