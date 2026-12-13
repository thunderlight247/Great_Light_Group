'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MessageCircle } from 'lucide-react';
import { BRAND_DATA } from '@/data/portfolioData';
import { SW_ROUTES } from '@/lib/routes';

/**
 * Phones only: once the visitor scrolls past the first screen, a bar at the bottom keeps
 * "Prices" and "WhatsApp" one tap away. Hidden near the contact form so it never covers it.
 */
export default function MobileActionBar() {
  const [show, setShow] = useState(false);
  const pathname = usePathname() || '';
  const onPrices = pathname.replace(/\/$/, '').endsWith('/services');

  useEffect(() => {
    const contact = document.getElementById('contact');
    let nearContact = false;
    const io = contact
      ? new IntersectionObserver(([e]) => {
          nearContact = e.isIntersecting;
          update();
        })
      : null;
    if (contact && io) io.observe(contact);
    function update() {
      setShow(window.scrollY > window.innerHeight * 0.8 && !nearContact);
    }
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => {
      window.removeEventListener('scroll', update);
      io?.disconnect();
    };
  }, []);

  return (
    <div
      className={`md:hidden fixed inset-x-0 bottom-0 z-40 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] glass-nav !border-b-0 border-t border-glg-line/10 transition-transform duration-300 ${
        show ? 'translate-y-0' : 'translate-y-full'
      }`}
      aria-hidden={!show}
    >
      <div className="flex gap-2">
        <Link
          href={onPrices ? '#contact' : SW_ROUTES.services}
          tabIndex={show ? 0 : -1}
          className="sw-btn sw-btn-ghost flex-1 !min-h-[46px] bg-glg-bg-elevated"
        >
          {onPrices ? 'Ask for a quote' : 'See prices'}
        </Link>
        <a
          href={`https://wa.me/${BRAND_DATA.softwareWhatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
            'Hello Great Light Group, I would like a website for my business.'
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={show ? 0 : -1}
          className="sw-btn sw-btn-primary flex-1 !min-h-[46px]"
        >
          <MessageCircle className="w-4 h-4" aria-hidden />
          WhatsApp us
        </a>
      </div>
    </div>
  );
}
