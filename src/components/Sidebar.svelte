<script lang="ts">
  import { profile, socialLinks } from "../lib/site";
  import { navLink } from "../lib/cva";

  let { activePath = "/" }: { activePath?: string } = $props();

  const nav = [
    { route: "/", label: "Works" },
    { route: "/talks", label: "Talks" },
    { route: "/blog", label: "Blog" },
    { route: "/cv", label: "CV" },
    { route: "/process", label: "Process" },
  ];
</script>

<aside class="sidebar sidebar--desktop">
  <div class="sidebar__top">
    <a href="/" class="sidebar__wordmark">{profile.name}</a>
    <p class="sidebar__summary measure">{profile.shortBio}</p>
    <nav class="sidebar__nav">
      {#each nav as item}
        <a
          href={item.route}
          class={navLink({ active: activePath === item.route })}
          style={activePath === item.route ? "color:var(--text);font-weight:600" : "color:var(--text-subtle)"}
        >
          {item.label}
        </a>
      {/each}
    </nav>
  </div>
  <div class="sidebar__bottom">
    <div class="sidebar__socials">
      {#each socialLinks as link}
        <a href={link.url} target="_blank" rel="noreferrer noopener" class="sidebar__social-link">
          {link.label} ↗
        </a>
      {/each}
    </div>
    <div class="sidebar__status">
      <span class="status-dot"></span>
      available
    </div>
  </div>
</aside>

<style>
  .sidebar { display:flex; flex-direction:column; justify-content:space-between; padding:1.5rem; border-right:1px solid var(--keyline); }
  .sidebar--desktop { display:none; }
  @media (width >= 64rem) { .sidebar--desktop { display:flex; } }
  .sidebar__wordmark { font-size:1.25rem; font-weight:700; display:block; margin-bottom:.5rem; color:var(--text); text-decoration:none; }
  .sidebar__summary { font-size:.875rem; color:var(--text-subtle); line-height:1.5; margin-bottom:.75rem; }
  .sidebar__nav { display:flex; flex-direction:column; gap:.25rem; }
  :global(.nav-link) { text-decoration:none; transition:opacity .15s; }
  :global(.nav-link:hover) { opacity:.7; }
  :global(.active-link) { text-decoration:none; }
  .sidebar__socials { display:flex; flex-wrap:wrap; gap:.5rem; font-size:.75rem; color:var(--text-subtle); }
  .sidebar__social-link { color:var(--text-subtle); text-decoration:none; }
  .sidebar__social-link:hover { opacity:.7; }
  .sidebar__status { display:flex; align-items:center; gap:.25rem; color:var(--text-subtle); font-size:.75rem; margin-top:.5rem; }
  :global(.status-dot) { width:8px; height:8px; border-radius:50%; background:var(--green); display:inline-block; flex-shrink:0; }
  .measure { max-width:36rem; }
</style>
