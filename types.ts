
export interface Property {
  id: string;
  title: string;
  neighborhood: string;
  price: string;
  status: 'Sold' | 'Under Contract' | 'Active';
  achievement?: string;
  image: string;
  beds: number;
  baths: number;
  sqft: number;
  description: string;
}

export interface Testimonial {
  id: string;
  name: string;
  text: string;
  location: string;
  rating: number;
}
