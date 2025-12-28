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

<div>
  <h1>Sign Up</h1>

  <form on:submit|preventDefault={login}>
    
    <input
      type="text"
      placeholder="Username"
      bind:value={name}
      required
    />

    <input
      type="email"
      placeholder="Email"
      bind:value={email}
      required
    />

    <input
      type="password"
      placeholder="Password"
      bind:value={password}
      required
    />

    <button disabled={loading}>
      {loading ? "Signing in..." : "Sign in"}
    </button>
  </form>
</div>
