
import { Product } from './types';

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'VS Pro Striker 3000',
    price: 189.99,
    category: 'Power',
    description: 'Dominate the net with raw power. The Striker 3000 features a carbon fiber face and a polymer honeycomb core designed for maximum pop.',
    features: ['16mm Core Thickness', 'Carbon Friction Surface', 'Elongated Handle'],
    // User confirmed local file exists in public/images/
    imageUrl: '/public/images/product-1-striker.png',
    rating: 4.9
  },
  {
    id: 'p2',
    name: 'VS Control Master Air',
    price: 169.99,
    category: 'Control',
    description: 'Precision placing is the name of the game. The Control Master Air offers a massive sweet spot and soft touch for dinking battles.',
    features: ['Wide-body Shape', 'Soft-Touch Grip', 'Vibration Dampening'],
    // Clean, minimal, focus on precision
    imageUrl: 'https://images.unsplash.com/photo-1632170066204-f80b15162d1e?q=80&w=1500&auto=format&fit=crop',
    rating: 4.8
  },
  {
    id: 'p3',
    name: 'VS Hybrid Elite X',
    price: 179.99,
    category: 'Hybrid',
    description: 'The best of both worlds. Balanced weight distribution allows for fast hands at the kitchen line and drive power from the baseline.',
    features: ['Balanced Swing Weight', 'Thermoformed Edges', 'Aerodynamic Throat'],
    // Court context, balanced lighting
    imageUrl: 'https://images.unsplash.com/photo-1592667368565-d60155b1f834?auto=format&fit=crop&q=80&w=800',
    rating: 4.7
  },
  {
    id: 'p4',
    name: 'VS Spin Doctor',
    price: 199.99,
    category: 'Control',
    description: 'Generate insane RPMs with our grit-blasted surface texture. Perfect for players who shape their shots.',
    features: ['Raw Carbon Face', 'Max Grit Texture', 'Standard Shape'],
    // Detailed texture shot
    imageUrl: 'https://images.unsplash.com/photo-1604514589337-46c5842bd92b?auto=format&fit=crop&q=80&w=800',
    rating: 5.0
  },
  {
    id: 'p5',
    name: 'VS Smasher Light',
    price: 149.99,
    category: 'Power',
    description: 'A lightweight option for faster hand speed without sacrificing the knockout power you need.',
    features: ['Lightweight (7.6oz)', 'Edgeless Design', 'Power Core'],
    // Dynamic, bright, speed suggestion
    imageUrl: 'https://images.unsplash.com/photo-1599395066928-867c29676774?auto=format&fit=crop&q=80&w=800',
    rating: 4.5
  },
  {
    id: 'p6',
    name: 'VS Starter Pack',
    price: 89.99,
    category: 'Hybrid',
    description: 'Everything you need to get on the court. Includes two reliable composite paddles and 4 outdoor balls.',
    features: ['2 Paddles', '4 Balls', 'Carry Bag'],
    // Lifestyle, group of items
    imageUrl: 'https://images.unsplash.com/photo-1599401732064-00647c2a7164?auto=format&fit=crop&q=80&w=800',
    rating: 4.6
  }
];

export const SYSTEM_INSTRUCTION = `You are "Volley", the AI assistant for "Volley & Smash", a premium Pickleball brand.
Your goal is to help customers find the right paddle based on their playing style.
Here is our product catalog:
${JSON.stringify(MOCK_PRODUCTS.map(p => ({ name: p.name, category: p.category, price: p.price, description: p.description })))}

Rules:
1. Be enthusiastic and knowledgeable about Pickleball.
2. If a user asks for "Power", recommend the 'VS Pro Striker 3000' or 'VS Smasher Light'.
3. If a user asks for "Control" or "Dinking", recommend the 'VS Control Master Air' or 'VS Spin Doctor'.
4. If they are unsure or want balance, recommend the 'VS Hybrid Elite X'.
5. Always keep answers concise (under 100 words).
6. Format paddle names in bold e.g. **VS Pro Striker**.
7. Do not mention competitors.`;
