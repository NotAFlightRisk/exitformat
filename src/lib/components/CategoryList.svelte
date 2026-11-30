<script lang="ts">
  import CategorySymbol from '#lib/components/CategorySymbol.svelte';
  import ServiceLink from '#lib/components/ServiceLink.svelte';
  import type { Attachment } from 'svelte/attachments';
  import type { CategoryCard } from '#lib/data/types.ts';
  import { count } from '#lib/text.ts';
  import { tooltip } from '#lib/tooltip.svelte.ts';

  let { categories, level = 3 }: { categories: CategoryCard[]; level?: 2 | 3 } = $props();

  const rows = 2;
  // what a small phone fits, until the browser has counted the real thing
  let columns = $state(4);

  // every card's the same width, so any one icon grid can count for the lot
  const measure: Attachment<HTMLElement> = (grid) => {
    const observer = new ResizeObserver(() => {
      columns = getComputedStyle(grid).gridTemplateColumns.split(' ').length;
    });
    observer.observe(grid);
    return () => observer.disconnect();
  };

  // full rows of icons, the last spot saved for a count of the rest
  const fitted = ({ examples }: CategoryCard) =>
    examples.length > columns * rows ? examples.slice(0, columns * rows - 1) : examples;
</script>

<ul class="categories">
  {#each categories as category (category)}
    {@const shown = fitted(category)}
    {@const rest = category.services - shown.length}
    <li>
      <span class="element" aria-hidden="true">
        <span class="number">{category.services}</span>
        <span class="symbol"><CategorySymbol id={category.id} name={category.name} /></span>
      </span>
      <div class="text">
        <svelte:element this={`h${level}`}>
          <a class="title" href={category.href}>{category.name}</a>
        </svelte:element>
        <p class="description">{category.description}</p>
        {#if category.examples.length}
          <ul class="examples" aria-label="Some of its services" {@attach measure}>
            {#each shown as service (service)}
              <li><ServiceLink {service} named={false} /></li>
            {/each}
            {#if rest > 0}
              <li>
                <a
                  class="more"
                  href="{category.href}#services"
                  {@attach tooltip({ title: `${rest} more in ${category.name}` })}
                >
                  +{rest}<span class="visually-hidden"> more in {category.name}</span>
                </a>
              </li>
            {/if}
          </ul>
        {/if}
        <p class="counts">
          {count(category.services, 'service')} and
          {count(category.migrations, 'move guide')}
        </p>
      </div>
    </li>
  {/each}
</ul>

<style>
  /* each card draws its own edge, so a short last row leaves a gap rather than a stretched card */
  .categories {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(24rem, 100%), 1fr));
    gap: var(--hairline);
    list-style: none;
  }

  .categories > li {
    position: relative;
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    gap: var(--space-5);
    align-items: start;
    padding: var(--space-5);
    outline: var(--hairline) solid var(--rule);
    background: var(--surface-raised);
    transition: background-color var(--quick) var(--ease);

    &:hover {
      background: var(--surface-hover);

      .element {
        border-color: var(--accent);
      }
    }
  }

  .element {
    display: grid;
    grid-template-rows: auto 1fr;
    inline-size: 5rem;
    block-size: 5rem;
    padding: var(--space-1) var(--space-2);
    border: var(--hairline) solid var(--rule-strong);
    background: var(--surface-raised);
    transition: border-color var(--quick) var(--ease);
  }

  .number {
    font-size: var(--size-xs);
    font-variant-numeric: tabular-nums;
  }

  .symbol {
    align-self: center;
    justify-self: center;
    font-size: 1.875rem;
    font-weight: 800;
    line-height: 1;
    letter-spacing: -0.03em;
  }

  .text {
    display: grid;
    gap: var(--space-2);
  }

  h2,
  h3 {
    font-size: var(--size-lg);
  }

  /* the title's link stretches over the whole card */
  .title {
    text-decoration: none;

    &::after {
      content: '';
      position: absolute;
      inset: 0;
    }

    &:focus-visible {
      outline: 0;

      &::after {
        outline: 2px solid var(--accent);
        outline-offset: -2px;
      }
    }
  }

  li:hover .title {
    text-decoration: underline var(--accent) 2px;
    text-underline-offset: 0.22em;
  }

  .examples {
    position: relative;
    display: grid;
    grid-template-columns: repeat(auto-fill, var(--tile-sm));
    gap: var(--space-2);
    padding-block: var(--space-1);
    list-style: none;

    /* flex, so each item is only as tall as its link, with no line of text around it */
    li {
      display: flex;
    }
  }

  /* the rest, counted on one more tile the size of the icons */
  .more {
    display: grid;
    place-items: center;
    inline-size: var(--tile-sm);
    block-size: var(--tile-sm);
    border: var(--hairline) solid var(--rule-strong);
    font-size: var(--size-xs);
    font-weight: 800;
    text-decoration: none;
    transition: border-color var(--quick) var(--ease);

    &:hover {
      border-color: var(--accent);
    }
  }

  .description {
    max-inline-size: 52ch;
    color: var(--text-muted);
  }

  .counts {
    font-size: var(--size-sm);
    font-weight: 650;
  }
</style>
