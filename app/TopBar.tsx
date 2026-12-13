import Link from "next/link";
import { signOut } from "./actions";

export default function TopBar({ email }: { email: string }) {
  return (
    <header className="topbar">
      <Link href="/" className="brand">
        Shelf
      </Link>
      <nav aria-label="Account">
        <span>{email}</span>
        <form action={signOut}>
          <button type="submit" className="secondary">
            Sign out
          </button>
        </form>
      </nav>
    </header>
  );
}
