<script lang="ts">
  import { onMount } from "svelte";
  import type { Theme } from "../machines/app";
  import { btn } from "../lib/cva";

  const themes: Theme[] = ["minimal", "bw", "terminal", "darkroom"];
  let theme = $state<Theme>("minimal");

  onMount(() => {
    theme = (document.documentElement.dataset.theme as Theme) || "minimal";
  });

  function cycle() {
    const i = (themes.indexOf(theme) + 1) % themes.length;
    theme = themes[i];
    localStorage.setItem("theme", theme);
    document.documentElement.dataset.theme = theme;
  }
</script>

<button onclick={cycle} class={btn({ intent: "outline", size: "sm" })} style="color:var(--text-subtle);border-color:var(--keyline)">
  {theme}
</button>
