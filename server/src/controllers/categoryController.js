import { store } from '../utils/inMemoryStore.js';
import Category from '../models/Category.js';

export const getCategories = async (req, res) => {
  try {
    if (req.isMongoConnected) {
      const categories = await Category.find({});
      return res.json(categories);
    } else {
      return res.json(store.categories);
    }
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const createCategory = async (req, res) => {
  try {
    const { name, description } = req.body;
    if (!name) return res.status(400).json({ message: 'Category name is required' });

    if (req.isMongoConnected) {
      const newCat = await Category.create({ name, description });
      return res.status(201).json(newCat);
    } else {
      const newCat = { _id: 'cat_' + Date.now(), name, description: description || '' };
      store.categories.push(newCat);
      return res.status(201).json(newCat);
    }
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;
    if (req.isMongoConnected) {
      await Category.findByIdAndDelete(id);
      return res.json({ message: 'Category deleted' });
    } else {
      store.categories = store.categories.filter((c) => c._id !== id);
      return res.json({ message: 'Category deleted' });
    }
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
