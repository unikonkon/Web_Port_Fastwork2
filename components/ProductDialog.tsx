'use client';

import { useEffect, useRef, useState } from 'react';
import { Minus, Plus, X } from 'lucide-react';
import ProductArt from './ProductArt';
import { formatPrice, type Product } from '@/data/products';
import { worlds } from '@/lib/worlds';
import { cartMaxQty } from './CartContext';

interface Props {
  product: Product | null;
  onClose: () => void;
  onAdd: (p: Product, qty: number) => void;
}

/** Product detail as the open book: cover on the left, back-cover copy on the right. */
export default function ProductDialog({ product, onClose, onAdd }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const [qty, setQty] = useState(1);
  const [shown, setShown] = useState<Product | null>(product);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (product) {
      setShown(product);
      setQty(1);
      if (!d.open) d.showModal();
    } else if (d.open) d.close();
  }, [product]);

  const world = shown ? worlds.find((w) => w.id === shown.world)! : worlds[1];

  return (
    <dialog
      ref={ref}
      className="product-dialog"
      aria-labelledby="pd-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      style={{ '--c-a': world.sky[0], '--c-b': world.sky[1], '--c-c': world.sky[2], '--c-accent': world.accent, '--c-on': world.onAccent, '--c-ink': world.ink } as React.CSSProperties}
    >
      {shown && (
        <div className="pd-book">
          <div className="pd-cover" aria-hidden="true">
            <span className="cover-code">{world.code} · {world.short}</span>
            <ProductArt shape={shown.art} colors={shown.colors} className="pd-art" />
            <span className="cover-sticker pd-sticker">
              <span>{formatPrice(shown.price)}</span>
            </span>
          </div>
          <div className="pd-copy">
            <button type="button" className="icon-button pd-close" onClick={onClose} aria-label="ปิด">
              <X size={20} />
            </button>
            <p className="pd-model">{shown.model}</p>
            <h2 id="pd-title">{shown.name}</h2>
            <p className="pd-desc">{shown.description}</p>
            <ul className="pd-specs">
              {shown.specs.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            <div className="pd-buy">
              <p className="pd-price">{formatPrice(shown.price)}</p>
              <div className="qty" role="group" aria-label="จำนวน">
                <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} disabled={qty <= 1} aria-label="ลดจำนวน">
                  <Minus size={16} />
                </button>
                <output aria-live="polite">{qty}</output>
                <button type="button" onClick={() => setQty((q) => Math.min(cartMaxQty, q + 1))} disabled={qty >= cartMaxQty} aria-label="เพิ่มจำนวน">
                  <Plus size={16} />
                </button>
              </div>
              <button
                type="button"
                className="button primary pd-add"
                onClick={() => {
                  onAdd(shown, qty);
                  onClose();
                }}
              >
                ใส่ตะกร้า · {formatPrice(shown.price * qty)}
              </button>
            </div>
            <p className="pd-note">ข้อมูลและราคาสินค้าเป็นตัวอย่างสำหรับเดโม</p>
          </div>
        </div>
      )}
    </dialog>
  );
}
