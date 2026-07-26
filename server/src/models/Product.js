import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String, required: true },
    category: { type: String, required: true },
    brand: { type: String, required: true },
    price: { type: Number, required: true },
    discountPrice: { type: Number },
    stock: { type: Number, required: true, default: 0 },
    rating: { type: Number, default: 4.5 },
    sku: { type: String, required: true, unique: true },
    tags: [{ type: String }],
    images: [{ type: String, required: true }],
  },
  { timestamps: true }
);

export default mongoose.models.Product || mongoose.model('Product', productSchema);
