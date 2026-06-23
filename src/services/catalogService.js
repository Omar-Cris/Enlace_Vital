import { supabaseRequest } from '../lib/supabaseRest';

const productFields = ['name', 'producer', 'zone', 'origin', 'price', 'unit', 'quantity', 'contact', 'image'];
const restaurantFields = ['name', 'district', 'cuisine', 'address', 'contact', 'status', 'image'];

function pickFields(source, fields) {
  return fields.reduce((payload, field) => {
    if (source[field] !== undefined) payload[field] = source[field];
    return payload;
  }, {});
}

function mapProduct(row) {
  return {
    ...row,
    updated: row.updated || 'Ahora',
  };
}

function mapRestaurant(row) {
  return {
    ...row,
    status: row.status || 'Activo',
  };
}

export async function fetchProducts() {
  const rows = await supabaseRequest('products?select=*&order=created_at.desc');
  return rows.map(mapProduct);
}

export async function createProduct(product) {
  const rows = await supabaseRequest('products?select=*', {
    method: 'POST',
    headers: {
      Prefer: 'return=representation',
    },
    body: JSON.stringify(pickFields(product, productFields)),
  });

  return mapProduct(rows[0]);
}

export async function deleteProduct(productId) {
  await supabaseRequest(`products?id=eq.${productId}`, {
    method: 'DELETE',
  });
}

export async function fetchRestaurants() {
  const rows = await supabaseRequest('restaurants?select=*&order=created_at.desc');
  return rows.map(mapRestaurant);
}

export async function createRestaurant(restaurant) {
  const rows = await supabaseRequest('restaurants?select=*', {
    method: 'POST',
    headers: {
      Prefer: 'return=representation',
    },
    body: JSON.stringify(pickFields(restaurant, restaurantFields)),
  });

  return mapRestaurant(rows[0]);
}
