import Link from "next/link";
import Image from "next/image";
import { cookies } from "next/headers";
import { createServerClient } from "@insforge/sdk/ssr";
import { signOut } from "@/actions/auth";

export async function Navbar() {
  const cookieStore = await cookies();
  const insforge = createServerClient({ cookies: cookieStore });
  const {
    data: { user },
  } = await insforge.auth.getCurrentUser();

  return (
    <header className="w-full bg-surface border-b border-border">
      <nav className="mx-auto flex max-w-[1440px] items-center justify-between px-6 h-20">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/mainIcon.jpg"
            alt="Matchora"
            width={160}
            height={42}
            className="h-14 w-auto object-contain mix-blend-multiply"
            priority
          />
        </Link>

        {/* Nav Links */}
        <div className="flex items-center gap-8">
          <Link
            href="/dashboard"
            className="text-sm font-medium text-text-dark hover:text-accent transition-colors"
          >
            Dashboard
          </Link>
          <Link
            href="/find-jobs"
            className="text-sm font-medium text-text-dark hover:text-accent transition-colors"
          >
            Find Jobs
          </Link>
          <Link
            href="/profile"
            className="text-sm font-medium text-text-dark hover:text-accent transition-colors"
          >
            Profile
          </Link>
        </div>

        {/* CTA */}
        {user ? (
          <form action={signOut}>
            <button
              type="submit"
              className="rounded-md bg-overlay px-4 py-2 text-sm font-medium text-white hover:bg-overlay-dark transition-colors"
            >
              Log Out
            </button>
          </form>
        ) : (
          <Link
            href="/login"
            className="rounded-md bg-overlay px-4 py-2 text-sm font-medium text-white hover:bg-overlay-dark transition-colors"
          >
            Start for free
          </Link>
        )}
      </nav>
    </header>
  );
}
