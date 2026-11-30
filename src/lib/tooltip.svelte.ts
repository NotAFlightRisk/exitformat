import type { Attachment } from 'svelte/attachments';
import { on } from 'svelte/events';

export type Tip = { title: string; text?: string };

export const tip = $state<{ shown: (Tip & { anchor: HTMLElement; box: DOMRect }) | null }>({
  shown: null
});

let leaving: ReturnType<typeof setTimeout> | undefined;

// long enough for the pointer to cross the gap onto the tip itself
const grace = 150;

export const holdTip = () => clearTimeout(leaving);

export const hideTip = () => {
  holdTip();
  tip.shown = null;
};

const leave = () => (leaving = setTimeout(hideTip, grace));

// keeps an open tip by its element as the page, or a table, scrolls under it
export const followTip = () => {
  if (tip.shown) tip.shown.box = tip.shown.anchor.getBoundingClientRect();
};

/** Shows a tip by the element on hover or keyboard focus, never on a tap */
export const tooltip =
  (content: Tip): Attachment<HTMLElement> =>
  (anchor) => {
    const show = () => {
      holdTip();
      tip.shown = { ...content, anchor, box: anchor.getBoundingClientRect() };
    };
    const off = [
      on(anchor, 'pointerenter', (event) => event.pointerType !== 'touch' && show()),
      on(anchor, 'focus', () => anchor.matches(':focus-visible') && show()),
      on(anchor, 'pointerleave', leave),
      on(anchor, 'blur', hideTip)
    ];
    return () => {
      off.forEach((stop) => stop());
      if (tip.shown?.anchor === anchor) hideTip();
    };
  };
