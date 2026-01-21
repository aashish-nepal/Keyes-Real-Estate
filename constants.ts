
import { Property, Testimonial } from './types';

export const BUSINESS_INFO = {
  name: "Keyes Real Estate",
  rating: 4.9,
  reviewsCount: 203,
  address: "1412 Colorado Blvd, Los Angeles, CA 90041",
  phone: "+1 (310) 486-9417",
  hours: "Mon - Fri: 9:00 AM - 6:00 PM, Sat: 10:00 AM - 4:00 PM",
  serviceAreas: ["Highland Park", "Eagle Rock", "Mount Washington", "DTLA", "Silver Lake", "Echo Park"],
};

export const PROPERTIES: Property[] = [
  {
    id: '1',
    title: "Modern Hillside Retreat",
    neighborhood: "Mount Washington",
    price: "$1,895,000",
    status: 'Sold',
    achievement: "Sold $221,000 Over Asking",
    image: "https://picsum.photos/seed/house1/1200/800",
    beds: 4,
    baths: 3,
    sqft: 2850,
    description: "A stunning architectural masterpiece perched on the hills of Mount Washington, featuring panoramic city views and luxury finishes."
  },
  {
    id: '2',
    title: "Charming Craftsman Bungalow",
    neighborhood: "Highland Park",
    price: "$1,250,000",
    status: 'Under Contract',
    achievement: "Under Contract in 15 Days",
    image: "https://picsum.photos/seed/house2/1200/800",
    beds: 3,
    baths: 2,
    sqft: 1600,
    description: "Meticulously restored historic bungalow in the heart of Highland Park's most sought-after street."
  },
  {
    id: '3',
    title: "Luxury Loft Living",
    neighborhood: "DTLA",
    price: "$945,000",
    status: 'Sold',
    achievement: "Record Price for Building",
    image: "https://picsum.photos/seed/house3/1200/800",
    beds: 1,
    baths: 2,
    sqft: 1400,
    description: "Industrial chic meets high-end luxury in this expansive DTLA Arts District loft."
  },
  {
    id: '4',
    title: "Eagle Rock Mid-Century",
    neighborhood: "Eagle Rock",
    price: "$1,550,000",
    status: 'Active',
    image: "https://picsum.photos/seed/house4/1200/800",
    beds: 3,
    baths: 2.5,
    sqft: 2100,
    description: "Iconic mid-century modern design with seamless indoor-outdoor flow and lush landscaping."
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: "Sarah & Mark Thompson",
    text: "I couldn't be happier with my experience and the home I purchased. The team at Keyes really knows the hillside neighborhoods like no one else.",
    location: "Mount Washington",
    rating: 5
  },
  {
    id: '2',
    name: "James L.",
    text: "Great communication, professional service, highly recommended. They made selling our Highland Park home feel effortless.",
    location: "Highland Park",
    rating: 5
  },
  {
    id: '3',
    name: "The Miller Family",
    text: "We’re now the proud owners of an 80-year-old house in a beautiful neighborhood. Their negotiation skills were top-notch.",
    location: "Eagle Rock",
    rating: 5
  }
];
