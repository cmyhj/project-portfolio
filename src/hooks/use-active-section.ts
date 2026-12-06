import { useEffect, useState } from 'react';

export default function useActiveSection(sectionIds: string[]) {
  const [activeSection, setActiveSection] = useState(sectionIds[0] ?? '');

  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));

    if (!sections.length) return;

    const update = () => {
      const marker = window.scrollY + window.innerHeight * 0.32;
      let current = sections[0].id;

      sections.forEach((section) => {
        if (section.offsetTop <= marker) current = section.id;
      });

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8) {
        current = sections[sections.length - 1].id;
      }

      setActiveSection(current);
    };

    let frame = 0;
    const handleScroll = () => {
      if (!frame) {
        frame = window.requestAnimationFrame(() => {
          update();
          frame = 0;
        });
      }
    };

    update();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [sectionIds]);

  return activeSection;
}
