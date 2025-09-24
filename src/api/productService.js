import products from '../data/products.json';

// Simulate API delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const getProducts = async () => {
  await delay(500);
  return products;
};

export const getProductById = async (id) => {
  await delay(500);
  const product = products.find(p => p.id === Number(id));
  if (!product) {
    throw new Error('Product not found');
  }
  return product;
};

// In a real app, you'd have functions like:
// export const addProduct = async (productData) => { ... };
// export const updateProduct = async (id, updateData) => { ... };
// export const deleteProduct = async (id) => { ... };