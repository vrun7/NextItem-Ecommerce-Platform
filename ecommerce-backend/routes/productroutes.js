import express from 'express';
import Product from '../models/product.js';


const router = express.Router();


// GET /products?search=&category=&min=&max=&page=&limit=
router.get("/", async (req, res) => {
  try {
    const { 
      category, 
      minPrice, 
      maxPrice, 
      rating, 
      search, 
      page = 1, 
      limit = 12 
    } = req.query;

    const filter = {};

    // Category Filter
    if (category) filter.category = category;

    // Price Range Filter
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    // Rating Filter
    if (rating) filter.rating = { $gte: Number(rating) };

    // Search Filter (title)
    if (search) {
      filter.title = { $regex: search, $options: "i" };
    }

    const skip = (page - 1) * limit;

    const products = await Product.find(filter)
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Product.countDocuments(filter);

    res.json({
      products,
      total,
      page: Number(page),
      totalPages: Math.ceil(total / limit)
    });
  } catch (err) {
    res.status(500).json({ error: "Error fetching products" });
  }
});



// GET /products/:id
router.get('/:id', async (req, res) => {
try {
const product = await Product.findById(req.params.id);
if (!product) return res.status(404).json({ error: 'Product not found' });
res.json(product);
} catch (err) {
console.error(err);
res.status(500).json({ error: 'Invalid product ID' });
}
});


export default router;