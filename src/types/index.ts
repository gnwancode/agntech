export interface Product {
  id: string;
  slug: string;
  name: string;
  price: number;
  description: string;
  imageUrl: string;
  downloadUrl: string;
  category: "tool" | "ai" | "resource" | "support";
  isFree: boolean;
  isActive: boolean;
}

export interface SiteConfig {
  username: string;
  displayName: string;
  bio: string;
  profileImageUrl: string;
  bannerImageUrl: string;
  socialLinks: SocialLink[];
}

export interface SocialLink {
  platform: string;
  label: string;
  url: string;
}

export interface PaymentTransaction {
  id: string;
  orderId: string;
  productSlug: string;
  customerName: string;
  customerEmail: string;
  grossAmount: number;
  status: "pending" | "success" | "failure";
  paymentType?: string;
  transactionStatus?: string;
  createdAt: string;
  updatedAt: string;
}
