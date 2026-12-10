import { useState } from 'react';
import { PRODUCTS } from '../data/pletratechData';
import { FloatingCard, MaskReveal, ScrollParallax, ScrollReveal } from './MotionPrimitives';
import { SpotlightCard } from './SpotlightCard';

function ProductImage({ src, alt, title }: { src: string; alt: string; title: string }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="flex aspect-[4/3] w-full items-center justify-center bg-gradient-to-br from-slate-200 to-slate-100 dark:from-[#0F172A] dark:via-[#0B0E17] dark:to-[#05060A] p-6">
        <span className="font-display text-lg font-semibold text-[#0284C7] dark:text-[#2EC4FF]">
          {title}
        </span>
      </div>
    );
  }

  return (
    <div className="aspect-[4/3] w-full overflow-hidden bg-slate-900 dark:bg-[#05060A]">
      <img
        src={src}
        alt={alt}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
      />
    </div>
  );
}

export function ProductsSection() {
  return (
    <section
      id="products"
      aria-labelledby="products-heading"
      className="border-t border-slate-200 dark:border-white/10 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-12">
        <ScrollReveal className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between border-b border-slate-200 dark:border-white/10 pb-6">
          <div className="space-y-2">
            <p className="font-mono-tabular text-sm font-semibold tracking-wide text-[#0369A1] dark:text-[#38BDF8]">
              05. Proprietary Accelerators
            </p>
            <MaskReveal>
              <h2
                id="products-heading"
                className="font-display text-3xl font-bold tracking-tight text-[#050914] dark:text-[#F4F6FB] sm:text-4xl"
              >
                Pre-built Salesforce products and agent frameworks
              </h2>
            </MaskReveal>
          </div>
          <p className="max-w-md text-sm text-[#1E293B] dark:text-[#CBD5E1]">
            Accelerate time-to-value with PletraTech’s battle-tested industry applications and Agentforce templates.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PRODUCTS.map((product, idx) => (
            <ScrollParallax key={product.id} offset={idx % 2 === 0 ? 14 : -14} className="h-full">
              <FloatingCard floatIndex={idx} floatRange={6} tiltMax={4} className="h-full">
                <SpotlightCard
                  as="article"
                  className="group flex h-full flex-col shadow-sm hover:shadow-lg dark:shadow-[0_18px_45px_rgba(0,0,0,0.4)]"
                >
                  <ProductImage src={product.image} alt={product.imageAlt} title={product.name} />
                  <div className="flex flex-1 flex-col justify-between p-6 space-y-4">
                    <div className="space-y-2">
                      <p
                        className={`font-mono-tabular text-xs ${
                          idx % 2 === 0
                            ? 'text-[#0284C7] dark:text-[#2EC4FF]'
                            : 'text-[#B45309] dark:text-[#F59E0B]'
                        }`}
                      >
                        {product.category}
                      </p>
                      <h3 className="font-display text-xl font-bold text-slate-900 dark:text-[#F4F6FB]">
                        {product.name}
                      </h3>
                      <p className="text-sm leading-relaxed text-slate-600 dark:text-[#A5B0C7]">
                        {product.description}
                      </p>
                    </div>

                    <ul className="space-y-1 border-t border-slate-200 dark:border-white/10 pt-3 text-xs text-slate-500 dark:text-[#7E8AA3]">
                      {product.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  </div>
                </SpotlightCard>
              </FloatingCard>
            </ScrollParallax>
          ))}
        </div>
      </div>
    </section>
  );
}
