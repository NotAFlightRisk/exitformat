<script lang="ts">
  import { innerWidth } from 'svelte/reactivity/window';
  import { followTip, hideTip, holdTip, tip } from '#lib/tooltip.svelte.ts';

  const gap = 8;

  let width = $state(0);
  let height = $state(0);

  // above the anchor if there's room, below if not, and never off the side of the screen
  const spot = $derived.by(() => {
    if (!tip.shown) return { top: 0, left: 0 };
    const { top, bottom, left, width: across } = tip.shown.box;
    const centred = left + across / 2 - width / 2;
    return {
      top: top - height - gap < 0 ? bottom + gap : top - height - gap,
      left: Math.max(gap, Math.min(centred, (innerWidth.current ?? 0) - width - gap))
    };
  });
</script>

<svelte:document
  onkeydown={(event) => event.key === 'Escape' && hideTip()}
  onscrollcapture={followTip}
/>

{#if tip.shown}
  <div
    class="tooltip"
    aria-hidden="true"
    bind:clientWidth={width}
    bind:clientHeight={height}
    style:top="{spot.top}px"
    style:left="{spot.left}px"
    onpointerenter={holdTip}
    onpointerleave={hideTip}
  >
    <strong>{tip.shown.title}</strong>
    {#if tip.shown.text}<span>{tip.shown.text}</span>{/if}
  </div>
{/if}

<style>
  .tooltip {
    position: fixed;
    z-index: 10;
    display: grid;
    max-inline-size: 16rem;
    padding: var(--space-1) var(--space-2);
    background: var(--text);
    color: var(--surface-raised);
    font-size: var(--size-xs);
    line-height: 1.4;
  }
</style>
