import mongoose from 'mongoose';

const { Schema } = mongoose;

const blogSchema = new Schema(
  {
    title:       { type: String, required: true, trim: true, maxlength: 200 },
    slug:        { type: String, required: true, unique: true, lowercase: true, trim: true },
    content:     { type: String, required: true },
    excerpt:     { type: String, trim: true, maxlength: 300 },
    author:      { type: String, default: 'DCC Infotech', trim: true },
    authorId:    { type: Schema.Types.ObjectId, ref: 'User' },
    category:    { type: String, required: true, trim: true },
    tags:        [{ type: String, lowercase: true, trim: true }],
    thumbnail:   {
      url:      String,
      publicId: String,
      alt:      String,
    },
    isPublished: { type: Boolean, default: false },
    publishedAt: { type: Date },
    viewCount:   { type: Number, default: 0 },
    seoMeta: {
      title:       { type: String, trim: true },
      description: { type: String, trim: true },
      ogImage:     { type: String },
    },
  },
  { timestamps: true }
);

blogSchema.index({ slug: 1 }, { unique: true });
blogSchema.index({ isPublished: 1, publishedAt: -1 });
blogSchema.index({ category: 1, isPublished: 1 });
blogSchema.index({ title: 'text', content: 'text', tags: 'text' });

export const Blog = mongoose.model('Blog', blogSchema);
