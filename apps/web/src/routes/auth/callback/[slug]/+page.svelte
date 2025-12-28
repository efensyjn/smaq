<script lang="ts">
  import { onMount } from "svelte";
  import { goto } from "$app/navigation";

  onMount(async () => {
    goto("/signup");
  });
</script>

<p>Processing login...</p>
