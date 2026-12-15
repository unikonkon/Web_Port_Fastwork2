'use client';

import { Plus } from 'lucide-react';
import ProductArt from './ProductArt';
import { formatPrice, type Product } from '@/data/products';
import { worlds } from '@/lib/worlds';

interface Props {
  product: Product;
  onOpen: (p: Product) => void;
  onAdd: (p: Product) => void;
  onPoint: (on: boolean) => void;
}

/** A product as a small paperback cover: sky of its world, the object, a round price sticker. */
export default function ProductCard({ product, onOpen, onAdd, onPoint }: Props) {
  const world = worlds.find((w) => w.id === product.world)!;
  return (
    <article
      className="cover-card"
      style={{ '--c-a': world.sky[0], '--c-b': world.sky[1], '--c-c': world.sky[2], '--c-accent': world.accent, '--c-on': world.onAccent, '--c-ink': world.ink } as React.CSSProperties}
      onPointerEnter={() => onPoint(true)}
      onPointerLeave={() => onPoint(false)}
    >
      <button type="button" className="cover-open" onClick={() => onOpen(product)} aria-label={`ดูรายละเอียด ${product.name} ${product.model}`}>
        <span className="cover-sky" aria-hidden="true">
          {product.isNew && <span className="cover-flag">ใหม่</span>}
          <ProductArt shape={product.art} colors={product.colors} className="cover-art" />
          <span className="cover-sticker">
            <span>{formatPrice(product.price)}</span>
          </span>
        </span>
        <span className="cover-body">
          <span className="cover-model">{product.model}</span>
          <span className="cover-name">{product.name}</span>
          <span className="cover-summary">{product.summary}</span>
        </span>
      </button>
      <div className="cover-actions">
        <span className="cover-price" aria-label={`ราคา ${formatPrice(product.price)}`}>{formatPrice(product.price)}</span>
        <button type="button" className="add-button" onClick={() => onAdd(product)} onFocus={() => onPoint(true)} onBlur={() => onPoint(false)}>
          <Plus size={18} strokeWidth={2.5} aria-hidden="true" />
          ใส่ตะกร้า
        </button>
      </div>
    </article>
  );
}
