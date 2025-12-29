<script lang="ts">
  import { authClient } from "$lib/client";

  let email = "";
  let password = "";
  let name = "";
  let loading = false;

  async function login() {
    loading = true;

    const { data, error } = await authClient.signUp.email({
      name: name,
      email: email,
      password: password,
      callbackURL: "/"
    });

    loading = false;
    console.log(error);
  }
</script>

<div class="min-h-screen flex items-center justify-center bg-gray-900 px-4">
  <div class="w-full max-w-md bg-gray-800 rounded-2xl shadow-xl p-8">
    <h1 class="text-2xl font-bold text-center text-white mb-6">
      Create Account
    </h1>

    <form on:submit|preventDefault={login} class="space-y-4">
      <input
        type="text"
        placeholder="Username"
        bind:value={name}
        required
        class="w-full px-4 py-2 rounded-lg bg-gray-700 text-white
               placeholder-gray-400 border border-gray-600
               focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      <input
        type="email"
        placeholder="Email"
        bind:value={email}
        required
        class="w-full px-4 py-2 rounded-lg bg-gray-700 text-white
               placeholder-gray-400 border border-gray-600
               focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      <input
        type="password"
        placeholder="Password"
        bind:value={password}
        required
        class="w-full px-4 py-2 rounded-lg bg-gray-700 text-white
               placeholder-gray-400 border border-gray-600
               focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      <button
        disabled={loading}
        class="w-full py-2 rounded-lg font-semibold text-white
               bg-blue-600 hover:bg-blue-700
               disabled:bg-blue-500 disabled:cursor-not-allowed
               transition"
      >
        {loading ? "Signing up..." : "Sign Up"}
      </button>
    </form>

    <p class="text-sm text-gray-400 text-center mt-6">
      Already have an account?
      <a href="/login" class="text-blue-400 hover:underline ml-1">
        Login
      </a>
    </p>
  </div>
</div>

