<script lang="ts">
  import { authClient } from "$lib/client";
  const session = authClient.useSession();
</script>

<div class="min-h-screen bg-gray-900 flex items-center justify-center px-4">
  <div class="w-full max-w-md bg-gray-800 rounded-2xl shadow-xl p-8 text-center">
    {#if $session.data}
      <!-- Logged In -->
      <h1 class="text-2xl font-bold text-white mb-2">
        Welcome
      </h1>

      <p class="text-lg text-blue-400 mb-6">
        {$session.data.user.name}
      </p>

      <button
        on:click={async () => {
          await authClient.signOut();
        }}
        class="w-full py-2 rounded-lg font-semibold text-white
               bg-red-600 hover:bg-red-700 transition"
      >
        Sign Out
      </button>

    {:else}
      <!-- Logged Out -->
      <h1 class="text-2xl font-bold text-white mb-6">
        Welcome to Smaq
      </h1>

      <div class="space-y-3">
        <a
          href="/login"
          class="block w-full py-2 rounded-lg text-center font-semibold
                 bg-blue-600 hover:bg-blue-700 text-white transition"
        >
          Login
        </a>

        <a
          href="/signup"
          class="block w-full py-2 rounded-lg text-center font-semibold
                 bg-gray-700 hover:bg-gray-600 text-white transition"
        >
          Sign Up
        </a>
      </div>
    {/if}
  </div>
</div>

