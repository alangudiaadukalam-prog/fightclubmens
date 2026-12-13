import { ASSET_PATHS } from '../assets/assetManifest.js';

export const BRAND_CONFIG = {
  name: 'FIGHTCLUB CLOTHING',
  shortName: 'FIGHTCLUB',
  phone: '8190809040',
  phoneHref: 'tel:8190809040',
  email: 'fightclubmens@gmail.com',
  emailHref: 'mailto:fightclubmens@gmail.com',
  instagramUrl: 'https://www.instagram.com/fightclub.offl?knvt=MTJzMG1haGhhZmpsag==',
  mapsUrl: 'https://maps.app.goo.gl/gTqDU9iBpSJSzyaW9?g_st=ac',
  mapsLabel: 'Open Store Location on Google Maps',
  logoWhiteBg: ASSET_PATHS.logoWhiteBg,
  logoTransparent: ASSET_PATHS.logoTransparent,
  heroBannerPath: ASSET_PATHS.heroBanner,
};

export const CATEGORIES = [
  {
    id: 'shirts',
    name: 'Shirts',
    slug: 'shirts',
    path: '/shirts',
    image: ASSET_PATHS.categories.shirts,
    mobileImage: ASSET_PATHS.mobileCategories.shirts,
    description: 'Printed, linen, and flannel shirts curated for everyday and occasion wear.',
  },
  {
    id: 'pants',
    name: 'Pants',
    slug: 'pants',
    path: '/pants',
    image: ASSET_PATHS.categories.pants,
    mobileImage: ASSET_PATHS.mobileCategories.pants,
    description: 'Relaxed linen and tailored trousers built for comfort and structure.',
  },
  {
    id: 'tshirts',
    name: 'T-Shirts',
    slug: 'tshirts',
    path: '/t-shirts',
    image: ASSET_PATHS.categories.tshirts,
    mobileImage: ASSET_PATHS.mobileCategories.tshirts,
    description: 'Oversized and statement tees designed for clean everyday styling.',
  },
];

export const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'Shirts', path: '/shirts' },
  { label: 'Pants', path: '/pants' },
  { label: 'T-Shirts', path: '/t-shirts' },
];
