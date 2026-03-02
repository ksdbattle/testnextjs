// src/constants/products.ts
export interface Product {
  id: string;
  sku: string;
  name: string;
  category: string;
  image: string;
}

export const FEATURED_PRODUCTS: Product[] = [
  // Beverages
  { id: '1', sku: 'BEV-001', name: 'Perrier Carbonated Mineral Water 11oz', category: 'Beverages', image: 'https://images.unsplash.com/photo-1551028150-64b9f398f678?w=400' },
  { id: '2', sku: 'BEV-002', name: 'Evian Natural Spring Water 500ml', category: 'Beverages', image: 'https://images.unsplash.com/photo-1560023907-5f339617ea30?w=400' },
  { id: '3', sku: 'BEV-003', name: 'Coca-Cola Classic 12oz Can (Pack of 24)', category: 'Beverages', image: 'https://images.unsplash.com/photo-1622483767028-3f66f34a507a?w=400' },
  
  // Snacks
  { id: '4', sku: 'SNK-001', name: 'Lays Classic Potato Chips Party Size', category: 'Snacks', image: 'https://images.unsplash.com/photo-1566478431375-7385639fd735?w=400' },
  { id: '5', sku: 'SNK-002', name: 'Doritos Nacho Cheese 9.25oz', category: 'Snacks', image: 'https://images.unsplash.com/photo-1599490659223-e1539775a6a3?w=400' },
  { id: '6', sku: 'SNK-003', name: 'Pringles Original Potato Crisps', category: 'Snacks', image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=400' },

  // Candy
  { id: '7', sku: 'CND-001', name: 'Haribo Goldbears Gummi Candy 5lb', category: 'Candy', image: 'https://images.unsplash.com/photo-1582050058244-4e18212086b5?w=400' },
  { id: '8', sku: 'CND-002', name: 'Skittles Original Fruit Chews 50oz', category: 'Candy', image: 'https://images.unsplash.com/photo-1581798459219-318e76aecc7b?w=400' },

  // Bakery
  { id: '9', sku: 'BAK-001', name: 'Nature Valley Oats n Honey Bars', category: 'Bakery', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400' },
  { id: '10', sku: 'BAK-002', name: 'Kind Bars Dark Chocolate Sea Salt', category: 'Bakery', image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400' },
];