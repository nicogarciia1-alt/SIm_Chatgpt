export type Category = {
  id: string;
  name: string;
  slug: string;
  children?: Category[];
};

export type Product = {
  id: string;
  title: string;
  description: string;
  category: string;
  subcategory: string;
  price: number;
  tags: string[];
  featured?: boolean;
  trendingScore?: number;
  previewUrl: string;
  fileType: '.json' | '.csv' | '.xlsx' | '.pdf' | '.zip' | 'external_link';
  seller: {
    id: string;
    name: string;
    rating: number;
    reviews: number;
  };
};
