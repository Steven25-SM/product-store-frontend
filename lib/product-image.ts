import type { Product } from '@/types/product';

// Fotografías de producto identificadas por modelo. Si el administrador agrega
// una URL propia, se respeta; se reemplazan únicamente imágenes de demostración.
const PRODUCT_PHOTOS: Array<{ match: string[]; url: string }> = [
  { match: ['ideapad 3', 'lenovo'], url: 'https://www.lenovo-online.co.za/cdn/shop/files/82H802SUSA_1.jpg?v=1732889448&width=1250' },
  { match: ['m280', 'logitech'], url: '/products/logitech-m280.jpg' },
  { match: ['mi band 8 pro', 'smartwatch xiaomi'], url: 'https://images-na.ssl-images-amazon.com/images/I/71iBrsQzbqL.jpg' },
  { match: ['kumara', 'k552', 'redragon kumara'], url: 'https://vivadigital.com.co/img/products/Teclado_Mecnico_KUMARA_K552_Redragon_Black/Teclado_Mecnico_KUMARA_K552_Redragon_Black16504021321.jpg' },
  { match: ['wh-ch510', 'sony'], url: 'https://media.ldlc.com/r1600/ld/products/00/05/48/82/LD0005488235_2.jpg' },
  { match: ['zeus', 'redragon'], url: 'https://static.wixstatic.com/media/71a6c2_fe6d12e49de440cc83e64a4dcaba4871~mv2.png' },
];


export function getProductImage(
  product: Pick<Product, 'nombre' | 'ImageUrl'>
): string {
  const name = (product.nombre || '').toLocaleLowerCase('es');

  const matchedPhoto = PRODUCT_PHOTOS.find((entry) =>
    entry.match.some((term) => name.includes(term))
  );

  // Para el Logitech M280 utilizamos nuestra fotografía local.
  if (name.includes('m280') || name.includes('logitech')) {
    return '/products/logitech-m280.jpg';
  }

  const isPlaceholder =
    !product.ImageUrl ||
    /picsum\.photos|placehold|placeholder|vatanbilgisayar/i.test(
      product.ImageUrl
    );

  if (!isPlaceholder) {
    return product.ImageUrl as string;
  }

  return matchedPhoto?.url || '/images/product-store-hero.png';
}
