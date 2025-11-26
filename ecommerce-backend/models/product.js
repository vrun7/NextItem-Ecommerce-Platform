import mongoose from 'mongoose';


const reviewSchema = new mongoose.Schema({
rating: { type: Number, required: true },
comment: { type: String },
date: { type: Date },
reviewerName: { type: String },
reviewerEmail: { type: String }
});


const productSchema = new mongoose.Schema({
title: { type: String, required: true, trim: true },
description: { type: String, default: '' },
image: { type: String, required: true },
images: { type: [String], default: [] },
price: { type: Number, required: true },
rating: { type: Number, default: 0 },
category: { type: String, required: true },
reviews: { type: [reviewSchema], default: [] },
returnPolicy: { type: String, default: '' },
minimumOrderQuantity: { type: Number, default: 1 },
meta: { type: Object, default: {} }
}, { timestamps: true });


export default mongoose.model('Product', productSchema);