export interface NavLink {
  label: string;
  href: string;
}

export interface CTAButton {
  label: string;
  type: "primary" | "secondary";
  action: string;
}

export interface Ingredient {
  name: string;
  description: string;
  icon: string;
}

export interface Benefit {
  title: string;
  description: string;
  icon: string;
}

export interface TrustBadge {
  label: string;
  icon: string;
}

export interface Certification {
  name: string;
  authority: string;
  type?: string;
  license_number?: string;
  icon: string;
}

export interface Testimonial {
  name: string;
  location: string;
  rating: number;
  review: string;
  avatar: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface ContactDetails {
  website: string;
  email: string;
  phone: string;
  phone_display: string;
}

export interface Pricing {
  mrp: number;
  currency: string;
  symbol: string;
  original_price: number;
  discount_label: string;
  buy_link: string;
  cta_buttons: CTAButton[];
}

export interface ProductData {
  product_name: string;
  category: string;
  tagline: string;
  description: string;
  hero_cta_buttons: CTAButton[];
  nav_links: NavLink[];
  ingredients: Ingredient[];
  dosage: string;
  benefits: Benefit[];
  trust_badges: TrustBadge[];
  storage_instructions: string[];
  additional_notes: string[];
  pack_size: string;
  product_type: string;
  certifications: Certification[];
  testimonials: Testimonial[];
  faq: FAQ[];
  manufacturer: { name: string; address: string };
  marketer: { name: string; address: string };
  contact_details: ContactDetails;
  license: { manufacturing_license: string; fssai_license_number: string };
  batch_details: { batch_number: string; manufacturing_date: string; expiry_date: string };
  pricing: Pricing;
}
