'use client';

import { useEffect, useRef } from 'react';
import { Minus, Plus, Trash2, X } from 'lucide-react';
import ProductArt from './ProductArt';
import { useCart, cartMaxQty } from './CartContext';
import { formatPrice } from '@/data/products';
import { worlds } from '@/lib/worlds';

interface Props {
  open: boolean;
  onClose: () => void;
  onBrowse: () => void;
}

/** The cart as a cargo manifest: one line per crate, totals at the foot. */
export default function CartDrawer({ open, onClose, onBrowse }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const { lines, count, subtotal, setQty, remove } = useCart();

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      className="cart-drawer"
      aria-labelledby="cart-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="cart-panel">
        <header className="cart-head">
          <h2 id="cart-title">ตะกร้าสินค้า</h2>
          <span className="cart-count">{count} ชิ้น</span>
          <button type="button" className="icon-button" onClick={onClose} aria-label="ปิดตะกร้า">
            <X size={20} />
          </button>
        </header>

        {lines.length === 0 ? (
          <div className="cart-empty">
            <p className="cart-empty-title">ตะกร้ายังว่าง</p>
            <p>บินผ่านประตูวาร์ปแล้วกด “ใส่ตะกร้า” ที่สินค้าที่ชอบ ของจะมารออยู่ตรงนี้</p>
            <button type="button" className="button secondary" onClick={onBrowse}>
              เริ่มเลือกสินค้า
            </button>
          </div>
        ) : (
          <ul className="manifest">
            {lines.map(({ product, qty }, n) => {
              const w = worlds.find((x) => x.id === product.world)!;
              return (
                <li key={product.id} className="manifest-line">
                  <span className="manifest-no" aria-hidden="true">{String(n + 1).padStart(2, '0')}</span>
                  <span className="manifest-art" style={{ '--c-b': w.sky[1], '--c-c': w.sky[2] } as React.CSSProperties} aria-hidden="true">
                    <ProductArt shape={product.art} colors={product.colors} />
                  </span>
                  <span className="manifest-info">
                    <span className="manifest-name">{product.name}</span>
                    <span className="manifest-model">
                      {product.model}
                      <span className="manifest-stamp" style={{ color: w.ink }}>{w.code}</span>
                    </span>
                    <span className="qty qty-small" role="group" aria-label={`จำนวน ${product.name}`}>
                      <button type="button" onClick={() => setQty(product.id, qty - 1)} aria-label="ลดจำนวน">
                        <Minus size={14} />
                      </button>
                      <output>{qty}</output>
                      <button type="button" onClick={() => setQty(product.id, qty + 1)} disabled={qty >= cartMaxQty} aria-label="เพิ่มจำนวน">
                        <Plus size={14} />
                      </button>
                    </span>
                  </span>
                  <span className="manifest-side">
                    <span className="manifest-price">{formatPrice(product.price * qty)}</span>
                    <button type="button" className="text-button" onClick={() => remove(product.id)} aria-label={`ลบ ${product.name} ออกจากตะกร้า`}>
                      <Trash2 size={15} aria-hidden="true" /> ลบ
                    </button>
                  </span>
                </li>
              );
            })}
          </ul>
        )}

        {lines.length > 0 && (
          <footer className="cart-foot">
            <div className="cart-total">
              <span>ยอดรวม</span>
              <strong>{formatPrice(subtotal)}</strong>
            </div>
            <p className="cart-ship">ค่าส่งคำนวณตอนชำระเงิน</p>
            <button type="button" className="button primary cart-checkout" disabled aria-describedby="checkout-note">
              ไปชำระเงิน
            </button>
            <p id="checkout-note" className="cart-note">
              ระบบชำระเงินยังไม่เปิด ตะกร้าถูกเก็บไว้ในเครื่องนี้
            </p>
          </footer>
        )}
      </div>
    </dialog>
  );
}
