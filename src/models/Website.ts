import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IWebsite extends Document {
  userId: string;
  businessName: string;
  slug: string;
  category: string;
  description: string;
  phone: string;
  whatsapp: string;
  address: string;
  themeColor: string;
  logo?: string;
  images: string[];
  content: {
    heroTitle: string;
    heroSubtitle: string;
    aboutSection: string;
    services: { title: string; description: string; icon?: string }[];
    testimonials: { name: string; feedback: string; role?: string }[];
    cta: string;
    seoDescription: string;
  };
  templateId: string;
  isPublished: boolean;

  createdAt: Date;
  updatedAt: Date;
}

const WebsiteSchema: Schema = new Schema({
  userId: { type: String, required: true },
  businessName: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  category: { type: String, required: true },
  description: { type: String },
  phone: { type: String },
  whatsapp: { type: String },
  address: { type: String },
  themeColor: { type: String, default: '#3b82f6' },
  logo: { type: String },
  images: [{ type: String }],
  content: {
    heroTitle: { type: String },
    heroSubtitle: { type: String },
    aboutSection: { type: String },
    services: [{ title: String, description: String, icon: String }],
    testimonials: [{ name: String, feedback: String, role: String }],
    cta: { type: String },
    seoDescription: { type: String },
  },
  templateId: { type: String, default: 'template1' },
  isPublished: { type: Boolean, default: false },

}, { timestamps: true });

const Website: Model<IWebsite> = mongoose.models.Website || mongoose.model<IWebsite>('Website', WebsiteSchema);
export default Website;
