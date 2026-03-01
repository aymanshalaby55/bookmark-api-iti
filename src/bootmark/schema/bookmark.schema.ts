import mongoose from 'mongoose';

export const BookmarkSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  url: {
    type: String,
    required: true,
    unique: true,
  },
  description: {
    type: String,
  },
  tags: {
    type: [String],
  },
}, { timestamps: true });

