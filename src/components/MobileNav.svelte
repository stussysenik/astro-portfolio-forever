<script lang="ts">
  let { activePath = "/" }: { activePath?: string } = $props();

  const nav = [
    { route: "/", label: "Works", icon: "▦" },
    { route: "/talks", label: "Talks", icon: "▤" },
    { route: "/blog", label: "Blog", icon: "▣" },
    { route: "/cv", label: "CV", icon: "▥" },
    { route: "/process", label: "Process", icon: "▧" },
  ];
</script>

<nav class="mobile-dock">
  {#each nav as item}
    <a
      href={item.route}
      class="mobile-dock__item"
      class:mobile-dock__item--active={activePath === item.route}
    >
      <span class="mobile-dock__icon">{item.icon}</span>
      <span class="mobile-dock__label">{item.label}</span>
    </a>
  {/each}
</nav>

<style>
  .mobile-dock {
    position: fixed; bottom: 0; left: 0; right: 0; z-index: 100;
    display: flex; align-items: center; justify-content: space-around;
    padding: .5rem 0; padding-bottom: calc(.5rem + env(safe-area-inset-bottom, 0px));
    background: var(--bg); border-top: 1px solid var(--keyline);
    backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px);
  }
  @media (width >= 64rem) { .mobile-dock { display: none; } }
  .mobile-dock__item {
    display: flex; flex-direction: column; align-items: center;
    gap: .125rem; text-decoration: none; color: var(--text-subtle);
    font-size: .625rem; padding: .25rem .5rem; min-height: 44px;
    justify-content: center; -webkit-tap-highlight-color: transparent;
  }
  .mobile-dock__item--active { color: var(--text); }
  .mobile-dock__icon { font-size: 1.25rem; line-height: 1; }
  .mobile-dock__label { }
</style>
