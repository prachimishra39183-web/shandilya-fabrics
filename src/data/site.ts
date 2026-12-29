export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Products', href: '#products' },
  { label: 'About', href: '#about' },
  { label: 'Quality', href: '#quality' },
  { label: 'Manufacturing', href: '#manufacturing' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

export type Product = {
  name: string;
  description: string;
  image: string
  category: string;
};

export const products: Product[] = [
  {
    name: 'Rayon Fabric',
    description: 'Soft, breathable and versatile fabric, perfect for garments and home textiles.',
    image: '/images/rayon-fabric.jpg',
    category: 'Rayon Fabrics',
  },
  {
    name: 'Satin Fabric',
    description: 'Luxurious sheen and smooth finish, ideal for premium fashion wear.',
    image: '/images/satin-fabric.jpg',
    category: 'Woven Fabrics',
  },
  {
    name: 'Taffeta Fabric',
    description: 'Crisp, structured and elegant fabric, perfect for formal and bridal wear.',
    image: '/images/taffeta-fabric.jpg',
    category: 'Woven Fabrics',
  },
  {
    name: 'Roto Print Fabric',
    description: 'Vibrant rotary prints with rich detailing, perfect for creative fashion designs.',
    image: '/images/roto-fabric.jpg',
    category: 'Printed Fabrics',
  },
  {
    name: 'Polyester Fabric',
    description: 'Durable, wrinkle-resistant and low-maintenance fabric for versatile applications.',
    image: '/images/polyester-fabric.jpg',
    category: 'Woven Fabrics',
  },
  {
    name: 'Grey Fabric',
    description: 'Raw, unfinished greige cloth, ready for dyeing, printing and finishing processes.',
    image: '/images/grey-fabric.jpg',
    category: 'Woven Fabrics',
  },
  {
    name: 'Pocketing Fabric',
    description: 'Sturdy, tightly woven fabric, ideal for garment pocket linings and innerwear applications.',
    image: '/images/pocketing-fabric.jpg',
    category: 'Woven Fabrics',
  },
  {
    name: 'Micro Fabric',
    description: 'Fine, smooth-textured fabric offering a lightweight feel and refined finish for apparel.',
    image: '/images/micro-fabric.jpg',
    category: 'Woven Fabrics',
  },
  {
    name: 'Rayon Grey Fabric',
    description: 'Soft, lightweight and breathable rayon fabric with a smooth texture, perfect for stylish dresses, kurtis and everyday apparel.',
    image: '/images/rayon-grey.png',
    category: 'Rayon Fabrics',
  },
  {
    name: 'TPU Fabric',
    description: 'Flexible, durable and water-resistant thermoplastic polyurethane fabric for protective and industrial applications.',
    image: '/images/tpu.png',
    category: 'Coated Fabrics',
  },
  {
    name: 'PVC Fabric',
    description: 'Strong, durable and water-resistant PVC-coated fabric, suitable for bags, upholstery and protective covers.',
    image: '/images/pvc.png',
    category: 'Coated Fabrics',
  },
  {
    name: 'Knitted Fabric',
    description: 'Soft, stretchable and comfortable fabric with excellent flexibility, ideal for casual wear and everyday clothing.',
    image: '/images/knitted.png',
    category: 'Knitted Fabrics',
  },
  {
    name: 'Tencel Fabric',
    description: 'Luxuriously soft, smooth and breathable fabric with excellent moisture absorption and a beautiful drape.',
    image: '/images/Tencel.png',
    category: 'Knitted Fabrics',
  },
  {
    name: 'Barbie Fabric',
    description: 'Elegant, smooth and finely textured fabric with a graceful drape, perfect for dresses, gowns and skirts.',
    image: '/images/barbie.png',
    category: 'Knitted Fabrics',
  },
  {
    name: 'Tokyo Fabric',
    description: 'Versatile fabric with a distinctive texture and comfortable feel, suitable for fashionable garments.',
    image: '/images/Tokyo.png',
    category: 'Knitted Fabrics',
  },
];

export type QualityItem = {
  title: string;
  description: string;
  icon: 'flask' | 'strength' | 'droplet' | 'ruler' | 'leaf' | 'badge-check';
};

export const qualityItems: QualityItem[] = [
  
];

export type ServiceItem = {
  title: string;
  description: string;
  icon: 'scissors' | 'truck' | 'wallet';
};

export const services: ServiceItem[] = [
  {
    title: 'Customized Services',
    description:
      'Bespoke fabric solutions tailored to your specific requirements — custom colors, patterns, and finishes.',
    icon: 'scissors',
  },
  {
    title: 'Logistics & Shipping',
    description:
      'Reliable shipment across India and internationally via multiple transport modes for timely delivery.',
    icon: 'truck',
  },
  {
  title: 'Logistics & Payment Terms',
  description:
    'Reliable pan-India and international deliveries through Road, Air and Sea freight. Flexible payment options include Bank Transfer (RTGS/NEFT), Letter of Credit (LC), Cheque, Credit Card and Advance Payment.',
  icon: 'wallet',
},
];

export const productFooterLinks = [
  'Rayon Fabric',
  'Satin Fabric',
  'Taffeta Fabric',
  'Roto Print Fabric',
  'Polyester Fabric',
  'Grey Fabric',
];
