import Link from "next/link";
import Image from "next/image";

export function Footer() {
  return (
    <footer className="w-full bg-surface border-t border-border">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <Image src="/mainIcon.jpg" alt="Matchora" width={110} height={28} />
        </Link>

        {/* Links */}
        <div className="flex items-center gap-6">
          <Link
            href="/dashboard"
            className="text-sm text-text-secondary hover:text-text-primary transition-colors"
          >
            Dashboard
          </Link>
          <Link
            href="/privacy"
            className="text-sm text-text-secondary hover:text-text-primary transition-colors"
          >
            Privacy Policy
          </Link>
          <Link
            href="/terms"
            className="text-sm text-text-secondary hover:text-text-primary transition-colors"
          >
            Terms &amp; Condition
          </Link>
        </div>
      </div>
    </footer>
  );
}
