/**
 * @typedef {Object} NavLinkItem
 * @property {string} name
 * @property {string} path
 */

/**
 * @type {NavLinkItem[]}
 */
export const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Contact', path: '/contact' },
];

/**
 * @typedef {Object} SocialLinkItem
 * @property {string} name
 * @property {string} icon
 * @property {string} url
 */

/**
 * @type {SocialLinkItem[]}
 */
export const SOCIAL_LINKS = [
  { name: 'Facebook', icon: 'Facebook', url: 'https://facebook.com/tokosandal' },
  { name: 'Instagram', icon: 'Instagram', url: 'https://instagram.com/tokosandal' },
  { name: 'Twitter', icon: 'Twitter', url: 'https://twitter.com/tokosandal' },
  { name: 'WhatsApp', icon: 'MessageCircle', url: 'https://wa.me/6281234567890' },
];

/**
 * @typedef {Object} ServiceItem
 * @property {string} title
 * @property {string} description
 * @property {string} icon
 */

/**
 * @type {ServiceItem[]}
 */
export const SERVICES_DATA = [
  {
    title: 'Sandal Pria',
    description: 'Koleksi sandal pria dengan desain maskulin dan kenyamanan maksimal.',
    icon: 'User',
  },
  {
    title: 'Sandal Wanita',
    description: 'Pilihan sandal wanita elegan dan stylish untuk setiap kesempatan.',
    icon: 'Users', // Using Users as a general icon for women's fashion
  },
  {
    title: 'Sandal Anak',
    description: 'Sandal aman dan nyaman untuk petualangan si kecil.',
    icon: 'Package', // Represents small packages/items
  },
  {
    title: 'Kustomisasi',
    description: 'Buat sandal impian Anda dengan layanan kustomisasi kami.',
    icon: 'Edit',
  },
  {
    title: 'Perawatan Sandal',
    description: 'Tips dan produk untuk menjaga sandal Anda tetap awet.',
    icon: 'Heart', // Represents care/love
  },
  {
    title: 'Pengiriman Cepat',
    description: 'Layanan pengiriman yang cepat dan terpercaya ke seluruh Indonesia.',
    icon: 'Truck',
  },
];

/**
 * @typedef {Object} TestimonialItem
 * @property {string} name
 * @property {string} text
 * @property {string} rating
 */

/**
 * @type {TestimonialItem[]}
 */
export const TESTIMONIALS_DATA = [
  {
    name: 'Ahmad Abdullah',
    text: 'Sandalnya sangat nyaman dan desainnya otentik. Pelayanan juga sangat responsif!',
    rating: '⭐⭐⭐⭐⭐',
  },
  {
    name: 'Fatima Zahra',
    text: 'Saya suka sekali dengan sandal wanita di sini, modelnya unik dan kualitasnya top.',
    rating: '⭐⭐⭐⭐⭐',
  },
  {
    name: 'Budi Santoso',
    text: 'Pengiriman cepat dan sandalnya persis seperti di gambar. Pasti akan beli lagi.',
    rating: '⭐⭐⭐⭐',
  },
];

/**
 * @typedef {Object} GalleryItem
 * @property {string} src
 * @property {string} alt
 * @property {string} category
 */

/**
 * @type {GalleryItem[]}
 */
export const GALLERY_DATA = [
  { src: '/images/sandal-1.svg', alt: 'Sandal Klasik Coklat', category: 'Klasik' },
  { src: '/images/sandal-2.svg', alt: 'Sandal Modern Emas', category: 'Modern' },
  { src: '/images/sandal-3.svg', alt: 'Sandal Premium Hitam', category: 'Premium' },
  { src: '/images/sandal-4.svg', alt: 'Sandal Etnik Biru', category: 'Etnik' },
  { src: '/images/sandal-5.svg', alt: 'Sandal Kulit Merah', category: 'Kulit' },
  { src: '/images/sandal-6.svg', alt: 'Sandal Mewah Hijau', category: 'Mewah' },
  { src: '/images/sandal-1.svg', alt: 'Sandal Klasik Detail', category: 'Klasik' },
  { src: '/images/sandal-2.svg', alt: 'Sandal Modern Detail', category: 'Modern' },
];