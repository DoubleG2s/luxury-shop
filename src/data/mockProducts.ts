export type Category = 'Apparel' | 'Accessories' | 'Leather' | 'Footwear' | 'T-Shirts' | 'Pants' | 'Collections';

export interface Product {
    id: string;
    name: string;
    price: number;
    originalPrice?: number; // New field for promotions
    category: Category;
    description: string;
    image: string;
    isNew?: boolean;
}

export const initialProducts: Product[] = [
    {
        id: '1',
        name: 'STRUCTURED WOOL COAT',
        price: 950,
        originalPrice: 1250,
        category: 'Apparel',
        description: 'A sharp, architectural silhouette tailored from premium heavyweight wool. Minimalist lapels and hidden closure.',
        image: '/images/structured-wool-coat.png',
        isNew: true,
    },
    {
        id: '2',
        name: 'MONOLITH LEATHER BOOT',
        price: 890,
        category: 'Footwear',
        description: 'Calfskin combat boots with chunky sharp-edged sole. zero-radius detailing and brutalist aesthetic.',
        image: '/images/monolith-leather-boot.png',
    },
    {
        id: '3',
        name: 'OBSIDIAN TOTE',
        price: 1450,
        category: 'Leather',
        description: 'Full-grain leather tote with rigid structure. Matte black hardware and raw edges.',
        image: '/images/obsidian-tote.png',
        isNew: true,
    },
    {
        id: '4',
        name: 'TECHNICAL QUILTED VEST',
        price: 450,
        originalPrice: 650,
        category: 'Apparel',
        description: 'Water-resistant geometric quilting. High collar and sharp angular pockets.',
        image: '/images/technical-quilted-vest.png',
    },
    {
        id: '5',
        name: 'SILVER SIGNET RING',
        price: 320,
        category: 'Accessories',
        description: 'Brushed sterling silver with flat top face. Industrial finish.',
        image: '/images/silver-signet-ring.png',
    },
    // New Products
    {
        id: '6',
        name: 'ESSENTIAL HEAVY TEE',
        price: 120,
        category: 'T-Shirts',
        description: 'Heavyweight organic cotton t-shirt with boxy fit and dropped shoulders.',
        image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1000&auto=format&fit=crop',
    },
    {
        id: '7',
        name: 'PLEATED WIDE TROUSER',
        price: 380,
        category: 'Pants',
        description: 'Wide-leg trousers with deep front pleats. Constructed from japanese wool blend.',
        image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=1000&auto=format&fit=crop',
    },
    {
        id: '8',
        name: 'SS26 RUNWAY LOOK 04',
        price: 2200,
        category: 'Collections',
        description: 'Full runway ensemble. Includes layered sheer knits and structured outerwear.',
        image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=1000&auto=format&fit=crop',
        isNew: true,
    },
    {
        id: '9',
        name: 'GEOMETRIC BRACELET',
        price: 180,
        originalPrice: 250,
        category: 'Accessories',
        description: 'Solid brass cuff with architectural lines. Oxidized finish.',
        image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=1000&auto=format&fit=crop',
    },
    {
        id: '10',
        name: 'ASYMMETRIC HEM DRESS',
        price: 890,
        category: 'Apparel',
        description: 'Fluid silk dress with sharp asymmetric hemline. Minimalist evening wear.',
        image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=1000&auto=format&fit=crop',
    }
];
