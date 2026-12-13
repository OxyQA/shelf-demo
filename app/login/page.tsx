import { redirect } from "next/navigation";
import { signIn } from "../actions";
import { currentUser } from "@/lib/auth";

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  if (await currentUser()) redirect("/");
  const { error } = await searchParams;
  return (
    <main>
      <div className="card">
        <h1>Sign in to Shelf</h1>
        {error && (
          <p role="alert" className="error">
            Email or password is incorrect.
          </p>
        )}
        <form action={signIn}>
          <label>
            Email
            <input name="email" type="email" autoComplete="username" required />
          </label>
          <label>
            Password
            <input name="password" type="password" autoComplete="current-password" required />
          </label>
          <button type="submit">Sign in</button>
        </form>
      </div>
    </main>
  );
}
