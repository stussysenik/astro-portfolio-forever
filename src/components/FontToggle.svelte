<script lang="ts">
  import type { Font } from "../machines/app";
  import { btn } from "../lib/cva";
  import { onMount } from "svelte";

  const fonts: Font[] = ["public", "mono", "serif"];
  let font = $state<Font>("public");

  onMount(() => {
    font = (document.documentElement.dataset.font as Font) || "public";
  });

  function cycle() {
    const i = (fonts.indexOf(font) + 1) % fonts.length;
    font = fonts[i];
    localStorage.setItem("preferred-font", font);
    document.documentElement.dataset.font = font;
  }
</script>

<button onclick={cycle} class={btn({ intent: "outline", size: "sm" })} style="color:var(--text-subtle);border-color:var(--keyline)">
  {font}
</button>
