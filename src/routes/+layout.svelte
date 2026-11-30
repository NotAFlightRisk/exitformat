<script lang="ts">
  import '../app.css';
  import { page } from '$app/state';
  import Breadcrumbs from '#lib/components/Breadcrumbs.svelte';
  import Logo from '#lib/components/Logo.svelte';
  import SearchBox from '#lib/components/SearchBox.svelte';
  import Seo from '#lib/components/Seo.svelte';
  import Tooltip from '#lib/components/Tooltip.svelte';
  import { dataset, ogCard, site } from '#lib/site.ts';

  let { children } = $props();

  const directory = [
    { href: '/categories', label: 'Categories' },
    { href: '/apps', label: 'Apps' },
    { href: '/migrate', label: 'Migrate' },
    { href: '/formats', label: 'Formats' }
  ];

  const project = [
    { href: '/about', label: 'About' },
    { href: '/contribute', label: 'Contribute' },
    { href: '/changelog', label: 'Changelog' },
    { href: site.repo, label: 'GitHub' }
  ];

  // GitHub's own mark, inline, so the footer never calls home to GitHub
  const githubMark =
    'M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z';

  const oops = $derived(page.status === 404 ? 'Page not found' : 'Something broke');
  const meta = $derived(
    page.data.meta ?? {
      title: page.error ? oops : site.name,
      description: site.description
    }
  );
  const failed = $derived((page.data.status ?? page.status) >= 400);
  // home, search and the error pages bring their own big search box
  const ownSearch = $derived(['/', '/search'].includes(page.url.pathname) || failed);
  // a service page's crumbs run through Categories, so that's the tab it lights up
  const section = $derived(page.data.crumbs?.[1]?.href);
  const current = (href: string) =>
    page.url.pathname === href ? 'page' : section === href ? 'true' : undefined;
</script>

<Seo
  {...meta}
  noindex={meta.noindex || failed}
  path={page.url.pathname}
  crumbs={page.data.crumbs}
  card={ogCard(page.error ? null : page.route.id, page.url.pathname)}
/>

<a class="skip" href="#main">Skip to content</a>

<header class="masthead">
  <div class="wrap bar">
    <a class="home" href="/"><Logo /></a>
    <nav class="primary" aria-label="Main">
      <ul>
        {#each directory as item (item.href)}
          <li><a href={item.href} aria-current={current(item.href)}>{item.label}</a></li>
        {/each}
      </ul>
    </nav>
    {#if !ownSearch}
      <div class="find"><SearchBox /></div>
    {/if}
  </div>
</header>

{#if page.data.crumbs}
  <div class="wrap trail"><Breadcrumbs crumbs={page.data.crumbs} /></div>
{/if}

<main id="main" class="wrap" tabindex="-1">
  {@render children()}
</main>

<footer class="colophon">
  <div class="wrap">
    <div class="chart sheet">
      <div class="brand">
        <Logo />
        <p>{site.tagline} An open directory of how to get your data out of online services.</p>
      </div>
      <nav aria-label="Directory">
        <ul>
          {#each directory as item (item.href)}<li><a href={item.href}>{item.label}</a></li>{/each}
        </ul>
      </nav>
      <nav aria-label="Project">
        <ul>
          {#each project as item (item.href)}<li><a href={item.href}>{item.label}</a></li>{/each}
        </ul>
      </nav>
      <div class="base">
        <p>
          The data's <a href={dataset.licence.file}>{dataset.licence.name}</a> and the code's
          <a href="{site.repo}/blob/main/LICENSE">MIT</a>, so take them wherever you like.
        </p>
        <a class="star" href={site.repo} rel="external">
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d={githubMark} /></svg>
          Star on GitHub
        </a>
      </div>
    </div>
  </div>
</footer>

<Tooltip />

<style>
  .skip {
    position: absolute;
    inset-block-start: var(--space-2);
    inset-inline-start: var(--space-2);
    z-index: 10;
    padding: var(--space-2) var(--space-4);
    background: var(--text);
    color: var(--surface-raised);
    font-weight: 700;
    translate: 0 -200%;

    &:focus {
      translate: 0;
    }
  }

  .masthead {
    border-block-end: var(--hairline) solid var(--rule);
    background: var(--surface-raised);
  }

  .bar {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr) minmax(16rem, 24rem);
    grid-template-rows: minmax(4rem, auto);
  }

  .home {
    display: flex;
    align-items: center;
    padding-inline-end: var(--space-5);
    border-inline-end: var(--hairline) solid var(--rule);
    text-decoration: none;
  }

  .primary {
    ul {
      display: flex;
      block-size: 100%;
      list-style: none;
    }

    a {
      display: flex;
      align-items: center;
      block-size: 100%;
      padding-inline: var(--space-5);
      border-inline-end: var(--hairline) solid var(--rule);
      border-block-end: var(--rule-heavy) solid transparent;
      font-weight: 650;
      text-decoration: none;
      transition:
        background-color var(--quick) var(--ease),
        border-color var(--quick) var(--ease);

      &:hover {
        background: var(--surface-hover);
      }

      &[aria-current] {
        border-block-end-color: var(--accent);
      }
    }
  }

  .find {
    display: flex;
    align-items: center;
    padding-inline-start: var(--space-4);
  }

  .trail {
    padding-block: var(--space-4) 0;
  }

  main {
    display: grid;
    gap: var(--space-7);
    padding-block: var(--space-4) var(--space-8);

    &:focus {
      outline: 0;
    }
  }

  .colophon {
    padding-block-end: var(--space-6);
  }

  .sheet {
    grid-template-columns: minmax(0, 2fr) repeat(2, minmax(0, 1fr));

    > * {
      padding: var(--space-5);
    }
  }

  .brand {
    display: grid;
    align-content: start;
    gap: var(--space-3);

    p {
      max-inline-size: 40ch;
      color: var(--text-muted);
    }
  }

  .colophon nav ul {
    display: grid;
    gap: var(--space-2);
    list-style: none;
  }

  /* licence on the left, star on the right, and the star drops under once they don't fit */
  .base {
    display: flex;
    flex-wrap: wrap;
    grid-column: 1 / -1;
    gap: var(--space-3) var(--space-5);
    align-items: center;
    justify-content: space-between;
    padding-block: var(--space-3);
    color: var(--text-muted);
    font-size: var(--size-sm);
  }

  .star {
    display: inline-flex;
    gap: var(--space-2);
    align-items: center;
    padding: var(--space-1) var(--space-3);
    border: var(--hairline) solid var(--control-edge);
    color: var(--text);
    font-weight: 650;
    text-decoration: none;
    white-space: nowrap;
    transition: background-color var(--quick) var(--ease);

    &:hover {
      background: var(--surface-hover);
    }

    svg {
      inline-size: 1.15em;
      block-size: 1.15em;
      fill: currentColor;
    }
  }

  @media (width < 40rem) {
    .trail {
      padding-block-start: var(--space-3);
    }

    main {
      gap: var(--space-6);
    }
  }

  /* once the links need the room, the search drops to a row of its own */
  @media (width < 66rem) {
    .bar {
      grid-template-columns: auto minmax(0, 1fr);
    }

    .find {
      grid-column: 1 / -1;
      padding: var(--space-2) var(--gutter);
      border-block-start: var(--hairline) solid var(--rule);
      margin-inline: calc(var(--gutter) * -1);
    }
  }

  /* and then so do the links, each as wide as its name needs and sharing out the rest */
  @media (width < 52rem) {
    .bar {
      grid-template-columns: minmax(0, 1fr);
      grid-template-rows: none;
    }

    .home {
      padding-block: var(--space-2);
      border-inline-end: 0;
    }

    .primary {
      margin-inline: calc(var(--gutter) * -1);
      border-block-start: var(--hairline) solid var(--rule);

      ul {
        display: grid;
        grid-auto-columns: minmax(max-content, 1fr);
        grid-auto-flow: column;
      }

      a {
        justify-content: center;
        padding: var(--space-2);
      }

      li:last-child a {
        border-inline-end: 0;
      }
    }

    .sheet {
      grid-template-columns: repeat(2, minmax(0, 1fr));

      .brand {
        grid-column: 1 / -1;
      }
    }
  }
</style>
