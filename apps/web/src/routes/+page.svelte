<script lang="ts">
  import { authClient } from "$lib/client";
  const session = authClient.useSession();
</script>

<div>
{#if $session.data}
  <p>
    {$session.data.user.name}
  </p>
  <button
    on:click={async () => {
      await authClient.signOut();
    }}
  >
    Sign Out
  </button>
{:else}
  <a href="/login">Login</a>
  <a href="/signup">Signup</a>
{/if}
</div>
