import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const headerHeight = 64;

// The page entrance animation scales the content. Use layout coordinates
// so that measuring during the entrance gives the same result as afterwards.
function layoutTop(element: HTMLElement) {
  let top = 0;
  for (
    let node: HTMLElement | null = element;
    node;
    node = node.offsetParent as HTMLElement | null
  ) {
    top += node.offsetTop;
  }
  return top;
}

export default function useScrollTimeline() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const stage = section?.querySelector<HTMLElement>('.timeline-stage');
    const items = Array.from(
      section?.querySelectorAll<HTMLElement>('ol > li') ?? []
    );
    if (!section || !stage || !items.length) return;

    const media = gsap.matchMedia();
    media.add('screen and (prefers-reduced-motion: no-preference)', () => {
      let step = 0;
      const measure = () => {
        // On short screens the last rows scroll into view naturally, using
        // part of the same scroll distance as the animation. Leave a small
        // gap below the last row without pushing the title under the header.
        const bottomPadding = parseFloat(getComputedStyle(stage).paddingBottom);
        const overflow = Math.max(
          0,
          stage.offsetHeight -
            bottomPadding +
            24 +
            headerHeight -
            window.innerHeight
        );
        const gaps = items.length - 1;
        step = Math.round(gsap.utils.clamp(130, 200, window.innerHeight * 0.2));
        if (gaps) step = Math.max(step, Math.ceil(overflow / gaps));
        section.style.setProperty(
          '--scroll-space',
          Math.max(0, gaps * step - overflow) + 'px'
        );
      };

      measure();
      const timeline = gsap.timeline();
      items.forEach((item, index) => {
        const path =
          item.querySelector('.internship-arc') ??
          items[index - 1]?.querySelector('.education-road');
        const marker = item.querySelector('.education-pin, .internship-logo');
        const caption = item.querySelector(
          '.education-details, .internship-caption'
        );
        const badge = item.querySelector(
          '.education-result, .internship-number'
        );

        // One timeline unit per stop. All stages are driven by scroll distance.
        if (path) {
          timeline.fromTo(
            path,
            { '--draw': 0 },
            { '--draw': 1, duration: 0.75, ease: 'power1.inOut' },
            index
          );
        }
        timeline.fromTo(
          item,
          { '--arrival': '0%' },
          { '--arrival': '100%', duration: 0.6 },
          index
        );
        timeline.fromTo(
          marker,
          { opacity: 0, y: 14, scale: 0.84 },
          { opacity: 1, y: 0, scale: 1, duration: 0.66, ease: 'power2.out' },
          index + 0.08
        );
        timeline.fromTo(
          caption,
          { opacity: 0, y: 16, pointerEvents: 'none' },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: 'power1.out',
            clearProps: 'transform',
          },
          index + 0.2
        );
        timeline.set(caption, { pointerEvents: 'auto' }, index + 0.6);
        timeline.fromTo(
          badge,
          { opacity: 0, scale: 0.92 },
          { opacity: 1, scale: 1, duration: 0.6, ease: 'power1.out' },
          index + 0.4
        );
      });

      const trigger = ScrollTrigger.create({
        trigger: section,
        animation: timeline,
        scrub: true,
        onRefreshInit: measure,
        start: () => layoutTop(section) - headerHeight - step,
        end: () => '+=' + step * items.length,
      });

      // Tab can reach a role before the user has scrolled to it.
      function onFocus(event: FocusEvent) {
        const target = event.target;
        if (
          !(target instanceof HTMLElement) ||
          !target.matches('.internship-caption button:focus-visible')
        ) {
          return;
        }
        const index = items.findIndex(item => item.contains(target));
        const position = trigger.start + (index + 1) * step;
        if (index >= 0 && window.scrollY < position - 1) {
          window.scrollTo({ top: position, behavior: 'instant' });
        }
      }

      // Lazy sections above this one may settle after ScrollTrigger mounts.
      const resize = new ResizeObserver(() => trigger.refresh());
      resize.observe(section.closest('main') ?? section);
      resize.observe(stage);
      section.addEventListener('focusin', onFocus);
      return () => {
        resize.disconnect();
        section.removeEventListener('focusin', onFocus);
        section.style.removeProperty('--scroll-space');
      };
    });
    return () => media.revert();
  }, []);

  return sectionRef;
}
