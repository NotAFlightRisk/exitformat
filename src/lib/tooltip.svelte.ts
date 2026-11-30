import type { Attachment } from 'svelte/attachments';
import { on } from 'svelte/events';

export type Tip = { title: string; text?: string };

export const tip = $state<{ shown: (Tip & { anchor: HTMLElement }) | null }>({ shown: null });

export const hideTip = () => (tip.shown = null);

/** Shows a tip by the element on hover or keyboard focus, never on a tap */
export const tooltip =
  (content: Tip): Attachment<HTMLElement> =>
  (anchor) => {
    const show = () => (tip.shown = { ...content, anchor });
    const off = [
      on(anchor, 'pointerenter', (event) => event.pointerType !== 'touch' && show()),
      on(anchor, 'focus', () => anchor.matches(':focus-visible') && show()),
      on(anchor, 'pointerleave', hideTip),
      on(anchor, 'blur', hideTip)
    ];
    return () => {
      off.forEach((stop) => stop());
      if (tip.shown?.anchor === anchor) hideTip();
    };
  };
