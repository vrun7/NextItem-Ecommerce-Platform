import mongoose from 'mongoose';
import Product from './models/product.js'
import products from './Data/product.json' with { type: 'json' };


// Replace with your Atlas connection string (keep credentials in env vars)
const MONGO_URI = process.env.MONGO_URI || 'mongodb+srv://vrunshrma8208:ecommercegfg@ecom.hbugtbl.mongodb.net/ecommerce?retryWrites=true&w=majority';


async function main() {
try {
await mongoose.connect(MONGO_URI);
console.log('Connected to MongoDB');


// Optional: clear collection first
await Product.deleteMany({});
console.log('Cleared products collection');


// Insert products (ensure each product has required fields)
const inserted = await Product.insertMany(
products.map((p) => ({
title: p.title,
description: p.description || p.meta?.description || '',
image: p.image || (p.images && p.images[0]) || '',
images: p.images || (p.image ? [p.image] : []),
price: p.price,
rating: p.rating || 0,
category: p.category || 'uncategorized',
reviews: p.reviews || [],
returnPolicy: p.returnPolicy || '',
minimumOrderQuantity: p.minimumOrderQuantity || 1,
meta: p.meta || {}
}))
);


console.log(`Inserted ${inserted.length} products`);
process.exit(0);
} catch (err) {
console.error('❌ Error importing:', err);
process.exit(1);
}
}


main();