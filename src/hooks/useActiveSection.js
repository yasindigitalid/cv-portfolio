import { useEffect, useState } from 'react';

// Id section yang sedang dibaca, untuk menandai menu.
export default function useActiveSection(ids) {
  const [active, setActive] = useState(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const root = document.documentElement;
      const atBottom = window.scrollY + window.innerHeight >= root.scrollHeight - 4;
      const passed = ids.filter((id) => {
        const element = document.getElementById(id);
        return element?.getBoundingClientRect().top <= window.innerHeight * 0.4;
      });
      setActive((atBottom && window.scrollY > 0 ? ids.at(-1) : passed.at(-1)) ?? null);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [ids]);

  return active;
}
