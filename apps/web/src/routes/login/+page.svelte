<script lang="ts">
  import { authClient } from "$lib/client";

  let email = "";
  let password = "";
  let loading = false;

  async function login() {
    loading = true;

    const { data, error } = await authClient.signIn.email({
      email: email,
      password: password,
      rememberMe: true,
      callbackURL: "/"
    });

    loading = false;
    console.log(error);
  }
</script>

<div>
  <h1>Login</h1>

  <form on:submit|preventDefault={login}>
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
      {loading ? "Loggin in..." : "Login"}
    </button>
  </form>
</div>
