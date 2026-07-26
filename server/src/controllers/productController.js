import { store } from '../utils/inMemoryStore.js';
import Product from '../models/Product.js';

export const getProducts = async (req, res) => {
  try {
    const { search, category, brand, minPrice, maxPrice, minRating, inStock, sort } = req.query;

    let products = [];
    if (req.isMongoConnected) {
      products = await Product.find({});
    } else {
      products = [...store.products];
    }

    // Filter logic
    if (search) {
      const q = search.toLowerCase();
      products = products.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          (p.tags && p.tags.some((t) => t.toLowerCase().includes(q)))
      );
    }

    if (category) {
      products = products.filter((p) => p.category.toLowerCase() === category.toLowerCase());
    }

    if (brand) {
      products = products.filter((p) => p.brand.toLowerCase() === brand.toLowerCase());
    }

    if (minPrice) {
      products = products.filter((p) => (p.discountPrice || p.price) >= parseFloat(minPrice));
    }

    if (maxPrice) {
      products = products.filter((p) => (p.discountPrice || p.price) <= parseFloat(maxPrice));
    }

    if (minRating) {
      products = products.filter((p) => p.rating >= parseFloat(minRating));
    }

    if (inStock === 'true') {
      products = products.filter((p) => p.stock > 0);
    }

    // Sorting logic
    if (sort === 'price-low') {
      products.sort((a, b) => (a.discountPrice || a.price) - (b.discountPrice || b.price));
    } else if (sort === 'price-high') {
      products.sort((a, b) => (b.discountPrice || b.price) - (a.discountPrice || a.price));
    } else if (sort === 'rating') {
      products.sort((a, b) => b.rating - a.rating);
    } else if (sort === 'newest') {
      products.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
    } else if (sort === 'name-asc') {
      products.sort((a, b) => a.name.localeCompare(b.name));
    }

    return res.json(products);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const getProductById = async (req, res) => {
  try {
    const { id } = req.params;
    let product;
    if (req.isMongoConnected) {
      product = await Product.findById(id);
    } else {
      product = store.products.find((p) => p._id === id);
    }

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    return res.json(product);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const createProduct = async (req, res) => {
  try {
    const { name, description, category, brand, price, discountPrice, stock, sku, tags, images } = req.body;

    if (!name || !description || !category || !brand || !price || stock === undefined || !sku) {
      return res.status(400).json({ message: 'Please fill all required product fields' });
    }

    const defaultImages = images && images.length > 0 ? images : ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80'];

    if (req.isMongoConnected) {
      const newProd = await Product.create({
        name,
        description,
        category,
        brand,
        price,
        discountPrice: discountPrice || price,
        stock,
        sku,
        tags: tags || [],
        images: defaultImages,
        rating: 4.8,
      });
      return res.status(201).json(newProd);
    } else {
      const newProd = {
        _id: 'prod_' + Date.now(),
        name,
        description,
        category,
        brand,
        price: parseFloat(price),
        discountPrice: discountPrice ? parseFloat(discountPrice) : parseFloat(price),
        stock: parseInt(stock),
        rating: 4.8,
        sku,
        tags: tags || [],
        images: defaultImages,
        createdAt: new Date().toISOString(),
      };
      store.products.unshift(newProd);
      return res.status(201).json(newProd);
    }
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    if (req.isMongoConnected) {
      const updated = await Product.findByIdAndUpdate(id, updateData, { new: true });
      if (!updated) return res.status(404).json({ message: 'Product not found' });
      return res.json(updated);
    } else {
      const index = store.products.findIndex((p) => p._id === id);
      if (index === -1) return res.status(404).json({ message: 'Product not found' });
      store.products[index] = { ...store.products[index], ...updateData };
      return res.json(store.products[index]);
    }
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    if (req.isMongoConnected) {
      await Product.findByIdAndDelete(id);
      return res.json({ message: 'Product deleted successfully' });
    } else {
      store.products = store.products.filter((p) => p._id !== id);
      return res.json({ message: 'Product deleted successfully' });
    }
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
