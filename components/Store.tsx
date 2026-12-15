'use client';

import dynamic from 'next/dynamic';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDown, Pause, Play, ShoppingBag } from 'lucide-react';
import { CartProvider, useCart } from './CartContext';
import ProductArt from './ProductArt';
import ProductCard from './ProductCard';
import ProductDialog from './ProductDialog';
import CartDrawer from './CartDrawer';
import { featuredId, formatPrice, productById, productsIn, type Product } from '@/data/products';
import { worlds, progressMax, type World } from '@/lib/worlds';
import { clamp, distanceAt, formatDistance } from '@/lib/journeyMath';
import { createScrollDriver, type ScrollDriver } from '@/lib/scroll';

const PortalScene = dynamic(() => import('./PortalScene'), { ssr: false });

const shelfWorlds = worlds.slice(1) as (World & { id: Product['world'] })[];

export default function Store() {
  return (
    <CartProvider>
      <StoreInner />
    </CartProvider>
  );
}

function StoreInner() {
  const cart = useCart();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [fallback, setFallback] = useState(false);
  const [software, setSoftware] = useState(false);
  const [detail, setDetail] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [pingCount, setPingCount] = useState(0);
  const [pointed, setPointed] = useState(false);
  const [toast, setToast] = useState<{ text: string; n: number } | null>(null);

  const driver = useRef<ScrollDriver | null>(null);
  const distanceRef = useRef<HTMLSpanElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const appRef = useRef<HTMLDivElement>(null);
  const featured = productById(featuredId)!;

  // Motion preference: start paused when the system asks for reduced motion, and follow changes.
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPaused(mq.matches);
    const on = (e: MediaQueryListEvent) => setPaused(e.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);

  useEffect(() => {
    driver.current = createScrollDriver();
    return () => driver.current?.dispose();
  }, []);

  const readProgress = useCallback(() => driver.current?.read() ?? 0, []);

  const onProgress = useCallback((p: number) => {
    if (distanceRef.current) distanceRef.current.textContent = formatDistance(distanceAt(p));
    railRef.current?.style.setProperty('--route', String(clamp(p / progressMax, 0, 1)));
  }, []);

  const onChapter = useCallback((i: number) => setActive(i), []);

  // Theme colour of the browser chrome follows the world.
  useEffect(() => {
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', worlds[active].themeColor);
  }, [active]);

  // Without WebGL: sections still theme the page as they enter view.
  useEffect(() => {
    if (!fallback) return;
    const root = document.documentElement;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const i = worlds.findIndex((w) => w.id === e.target.id);
          if (i < 0) return;
          setActive(i);
          const [a, b, c] = worlds[i].sky;
          root.style.setProperty('--sky-a', a);
          root.style.setProperty('--sky-b', b);
          root.style.setProperty('--sky-c', c);
        });
      },
      { rootMargin: '-40% 0px -55% 0px' },
    );
    worlds.forEach((w) => {
      const el = document.getElementById(w.id);
      if (el) io.observe(el);
    });
    const tick = () => onProgress(driver.current?.read() ?? 0);
    window.addEventListener('scroll', tick, { passive: true });
    tick();
    return () => {
      io.disconnect();
      window.removeEventListener('scroll', tick);
    };
  }, [fallback, onProgress]);

  const add = useCallback(
    (p: Product, qty = 1) => {
      cart.add(p.id, qty);
      setPingCount((n) => n + 1);
      setToast((t) => ({ text: `เพิ่ม ${p.name} ${p.model}${qty > 1 ? ` × ${qty}` : ''} แล้ว`, n: (t?.n ?? 0) + 1 }));
    },
    [cart],
  );

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(id);
  }, [toast]);

  const goTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: paused ? 'auto' : 'smooth', block: 'start' });
  };

  const world = worlds[active];

  return (
    <div
      ref={appRef}
      className="app"
      data-chapter={world.id}
      data-paused={paused || undefined}
      data-fallback={fallback || undefined}
      data-air={software ? 'off' : undefined}
    >
      <a className="skip-link" href="#tech">
        ข้ามไปที่สินค้า
      </a>

      <div className="backdrop" aria-hidden="true">
        <i className="backdrop-glow" />
        <i className="backdrop-grain" />
      </div>
      {!fallback && (
        <PortalScene
          readProgress={readProgress}
          onChapter={onChapter}
          onProgress={onProgress}
          onFallback={() => setFallback(true)}
          onSoftware={() => setSoftware(true)}
          paused={paused}
          pingCount={pingCount}
          pointed={pointed}
        />
      )}
      <div className="warp-veil" aria-hidden="true" />

      <header className="site-header">
        <a className="brand" href="#launch" aria-label="MITI หน้าแรก">
          MITI
        </a>
        <nav className="world-nav" aria-label="โลกสินค้า">
          {shelfWorlds.map((w, k) => (
            <a key={w.id} href={`#${w.id}`} aria-current={active === k + 1 ? 'location' : undefined} style={{ '--dot': w.accent } as React.CSSProperties}>
              {w.short}
            </a>
          ))}
        </nav>
        <button
          type="button"
          className="motion-toggle header-motion"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          aria-label={paused ? 'เล่นภาพเคลื่อนไหว' : 'พักภาพเคลื่อนไหว'}
        >
          {paused ? <Play size={15} /> : <Pause size={15} />}
        </button>
        <button type="button" className="cart-button" onClick={() => setCartOpen(true)} aria-label={`เปิดตะกร้า มี ${cart.count} ชิ้น`}>
          <ShoppingBag size={20} aria-hidden="true" />
          <span className="cart-label">ตะกร้า</span>
          <span className="cart-badge" key={cart.addSignal.n} data-bump={cart.addSignal.n > 0 || undefined}>
            {cart.count}
          </span>
        </button>
      </header>

      <div className="route-rail" ref={railRef} aria-hidden="true">
        <span className="rail-track">
          <span className="rail-fill" />
        </span>
        {worlds.map((w, k) => (
          <span key={w.id} className="rail-stop" data-on={active >= k || undefined} style={{ '--dot': w.accent, top: `${(k / (worlds.length - 1)) * 100}%` } as React.CSSProperties}>
            <span className="rail-name">{w.short}</span>
          </span>
        ))}
      </div>

      <main>
        {/* ── Cover ─────────────────────────────────────────── */}
        <section id="launch" className="hero" aria-labelledby="hero-title">
          <div className="hero-cover">
            <h1 id="hero-title" className="hero-heading">
              <span className="wordmark">MITI</span>
              <span className="hero-line">
                {worlds[0].title}
                <span className="hero-line-2">{worlds[0].subtitle}</span>
              </span>
            </h1>
            <p className="hero-blurb">{worlds[0].blurb}</p>
          </div>

          <div className="hero-foot">
            <article
              className="featured"
              aria-labelledby="featured-name"
              style={{ '--c-a': worlds[1].sky[0], '--c-b': worlds[1].sky[1], '--c-c': worlds[1].sky[2], '--c-accent': worlds[1].accent, '--c-on': worlds[1].onAccent, '--c-ink': worlds[1].ink } as React.CSSProperties}
            >
              <button type="button" className="featured-art" onClick={() => setDetail(featured)} aria-label={`ดูรายละเอียด ${featured.name} ${featured.model}`}>
                <ProductArt shape={featured.art} colors={featured.colors} />
                <span className="cover-sticker featured-sticker" aria-hidden="true">
                  <span>{formatPrice(featured.price)}</span>
                </span>
              </button>
              <div className="featured-copy">
                <h2 id="featured-name" className="featured-name">
                  {featured.name} <span>{featured.model}</span>
                </h2>
                <p className="featured-summary">{featured.summary}</p>
                <p className="featured-from">สินค้าแนะนำจากโลกแกดเจ็ต · {worlds[1].code}</p>
                <div className="featured-buy">
                  <span className="featured-price">{formatPrice(featured.price)}</span>
                  <button type="button" className="button primary" onClick={() => add(featured)}>
                    ใส่ตะกร้า
                  </button>
                  <button type="button" className="text-button" onClick={() => setDetail(featured)}>
                    ดูรายละเอียด
                  </button>
                </div>
              </div>
            </article>

            <nav className="series" aria-label="ทั้ง 4 โลกในชุดนี้">
              <p className="series-title">4 โลกที่รออยู่หลังประตูวาร์ป</p>
              <ol>
                {shelfWorlds.map((w) => (
                  <li key={w.id}>
                    <a href={`#${w.id}`} style={{ '--c-a': w.sky[0], '--c-b': w.sky[1], '--c-c': w.sky[2], '--c-accent': w.accent } as React.CSSProperties}>
                      <span className="series-spine" aria-hidden="true" />
                      <span className="series-code">{w.code}</span>
                      <span className="series-name">{w.title}</span>
                      <span className="series-count">{productsIn(w.id).length} ชิ้น</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </div>

          <button type="button" className="scroll-cue" onClick={() => goTo('tech')}>
            <ArrowDown size={18} aria-hidden="true" />
            เลื่อนเพื่อบินผ่านประตูแรก
          </button>
        </section>

        {shelfWorlds.map((w, k) => (
          <WorldShelf
            key={w.id}
            world={w}
            index={k + 1}
            onOpen={setDetail}
            onAdd={add}
            onPoint={setPointed}
            last={k === shelfWorlds.length - 1}
            closing={
              k === shelfWorlds.length - 1 ? (
                <Closing onOpenCart={() => setCartOpen(true)} onTop={() => goTo('launch')} />
              ) : null
            }
          />
        ))}
      </main>

      <div className="status" role="status" aria-live="off">
        <span className="status-dot" style={{ background: world.accent }} aria-hidden="true" />
        <span className="status-world">
          {world.code} · {world.short}
        </span>
        <span className="status-sep" aria-hidden="true" />
        <span className="status-distance" ref={distanceRef}>
          {formatDistance(0)}
        </span>
        <button
          type="button"
          className="motion-toggle"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          aria-label={paused ? 'เล่นภาพเคลื่อนไหว' : 'พักภาพเคลื่อนไหว'}
        >
          {paused ? <Play size={15} /> : <Pause size={15} />}
        </button>
      </div>

      <div className="toast-area" aria-live="polite">
        {toast && !cartOpen && (
          <div className="toast" key={toast.n}>
            <span>{toast.text}</span>
            <button type="button" className="text-button" onClick={() => setCartOpen(true)}>
              ดูตะกร้า
            </button>
          </div>
        )}
      </div>

      <ProductDialog product={detail} onClose={() => setDetail(null)} onAdd={add} />
      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        onBrowse={() => {
          setCartOpen(false);
          goTo('tech');
        }}
      />
    </div>
  );
}

interface ShelfProps {
  world: World & { id: Product['world'] };
  index: number;
  onOpen: (p: Product) => void;
  onAdd: (p: Product) => void;
  onPoint: (on: boolean) => void;
  last: boolean;
  closing: React.ReactNode;
}

function WorldShelf({ world, index, onOpen, onAdd, onPoint, closing }: ShelfProps) {
  const items = productsIn(world.id);
  const vars = { '--c-a': world.sky[0], '--c-b': world.sky[1], '--c-c': world.sky[2], '--c-accent': world.accent, '--c-on': world.onAccent, '--c-ink': world.ink } as React.CSSProperties;
  return (
    <>
      <div className="travel" aria-hidden="true" style={vars}>
        <div className="travel-mark">
          <span className="travel-num">{String(index).padStart(2, '0')}</span>
          <span className="travel-copy">
            <span className="travel-to">{world.title}</span>
            <span className="travel-gate">ประตูวาร์ป {index} จาก 4</span>
          </span>
        </div>
      </div>
      <section id={world.id} className="world" aria-labelledby={`${world.id}-title`} style={vars}>
        <div className="world-intro">
          <span className="world-code">{world.code}</span>
          <h2 id={`${world.id}-title`}>
            {world.title}
            <span className="world-sub">{world.subtitle}</span>
          </h2>
          <p className="world-blurb">{world.blurb}</p>
          <p className="world-count">{items.length} สินค้าในโลกนี้</p>
        </div>
        <ul className="shelf">
          {items.map((p) => (
            <li key={p.id}>
              <ProductCard product={p} onOpen={onOpen} onAdd={onAdd} onPoint={onPoint} />
            </li>
          ))}
        </ul>
        {closing}
      </section>
    </>
  );
}

function Closing({ onOpenCart, onTop }: { onOpenCart: () => void; onTop: () => void }) {
  const { count, subtotal } = useCart();
  return (
    <div className="closing">
      <div className="closing-plate">
        <h2>ถึงปลายทางแล้ว</h2>
        {count > 0 ? (
          <p>
            ในตะกร้ามี <strong>{count} ชิ้น</strong> รวม <strong>{formatPrice(subtotal)}</strong>
          </p>
        ) : (
          <p>ยังไม่มีของในตะกร้า ย้อนกลับไปเลือกจากโลกไหนก็ได้</p>
        )}
        <div className="closing-actions">
          <button type="button" className="button primary" onClick={onOpenCart}>
            เปิดตะกร้า
          </button>
          <button type="button" className="button secondary" onClick={onTop}>
            กลับท่าออก
          </button>
        </div>
      </div>
      <footer className="site-footer">
        <span className="brand-small">MITI</span>
        <p>เว็บเดโม สินค้า ราคา และรายละเอียดทั้งหมดเป็นข้อมูลตัวอย่าง</p>
      </footer>
    </div>
  );
}
