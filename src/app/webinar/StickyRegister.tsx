'use client';

import { useEffect, useState } from 'react';

// Mobile-only Register Now bar; hides once the #register form scrolls into view.
export default function StickyRegister() {
  const [formVisible, setFormVisible] = useState(false);

  useEffect(() => {
    const form = document.getElementById('register');
    if (!form) return;
    const io = new IntersectionObserver(([e]) => setFormVisible(e.isIntersecting), { threshold: 0.1 });
    io.observe(form);
    return () => io.disconnect();
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-[#942A45]/20 bg-[#FFF2E0] p-3 transition-transform duration-300 lg:hidden ${
        formVisible ? 'translate-y-full' : 'translate-y-0'
      }`}
      aria-hidden={formVisible}
    >
      <a
        href="#register"
        tabIndex={formVisible ? -1 : 0}
        className="block w-full rounded-full bg-[#942A45] py-3 text-center text-lg font-bold text-[#FFF2E0]"
      >
        Register Now
      </a>
    </div>
  );
}
