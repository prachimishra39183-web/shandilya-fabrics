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
  image: string;
};

export const products: Product[] = [
  {
    name: 'Rayon Fabric',
    description: 'Soft, breathable & versatile — perfect for garments and home textiles',
    image: '/images/rayon-fabric.jpg',
  },
  {
    name: 'Satin Fabric',
    description: 'Luxurious sheen & smooth finish — ideal for premium fashion wear',
    image: '/images/satin-fabric.jpg',
  },
  {
    name: 'Taffeta Fabric',
    description: 'Crisp, structured & elegant — perfect for formal and bridal wear',
    image: '/images/taffeta-fabric.jpg',
  },
  {
    name: 'Roto Print Fabric',
    description: 'Vibrant rotary prints with rich detailing — for fashion-forward designs',
    image: '/images/roto-fabric.jpg',
  },
  {
    name: 'Polyester Fabric',
    description: 'Durable, wrinkle-resistant & low maintenance — versatile choice',
    image: '/images/polyester-fabric.jpg',
  },
  {
    name: 'Grey Fabric',
    description: 'Raw, unfinished greige cloth — ready for dyeing and finishing processes',
    image: '/images/grey-fabric.jpg',
  },
  {
    name: 'Pocketing Fabric',
    description: 'Sturdy, tight-weave fabric — essential for garment pocket linings',
    image: '/images/pocketing-fabric.jpg',
  },
  {
    name: 'Micro Fabric',
    description: 'Ultra-smooth, fine texture — premium quality for high-end apparel',
    image: '/images/micro-fabric.jpg',
  },
];

export type QualityItem = {
  title: string;
  description: string;
  icon: 'flask' | 'strength' | 'droplet' | 'ruler' | 'leaf' | 'badge-check';
};

export const qualityItems: QualityItem[] = [
  {
    title: 'Spectrophotometer Testing',
    description:
      'Advanced color matching and consistency testing to ensure every batch meets exact shade specifications.',
    icon: 'flask',
  },
  {
    title: 'Tensile Strength Testing',
    description:
      'Rigorous strength testing of fabrics to guarantee durability and long-lasting performance under stress.',
    icon: 'strength',
  },
  {
    title: 'Colorfastness Testing',
    description:
      'Comprehensive testing to ensure colors remain vibrant after washing, light exposure, and daily wear.',
    icon: 'droplet',
  },
  {
    title: 'Dimensional Stability',
    description:
      'Precise measurements to verify fabrics maintain size and shape through various treatment processes.',
    icon: 'ruler',
  },
  {
    title: 'Chemical Analysis',
    description:
      'Thorough chemical testing ensuring fabrics are safe, non-toxic, and comply with environmental standards.',
    icon: 'leaf',
  },
  {
    title: 'Quality Certification',
    description:
      'Every product goes through a multi-point inspection process before being certified for dispatch.',
    icon: 'badge-check',
  },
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
    title: 'Flexible Payments',
    description:
      'Multiple payment options for hassle-free transactions — choose what works best for your business.',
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
