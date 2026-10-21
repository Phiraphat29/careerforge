import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full border-t border-border bg-surface py-8">
      <div className="lg:mx-10 mx-4 px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <span className="font-bold text-foreground text-sm block">
            CareerForge
          </span>
          <p className="text-xs text-muted mt-1">
            &copy; {new Date().getFullYear()} CareerForge.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 text-[10px] sm:text-xs text-muted">
          <span>Created by</span>
          <Link
            href="https://github.com/Phiraphat29"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground transition-colors underline underline-offset-2 whitespace-nowrap"
          >
            Phiraphat Loratsachan
          </Link>
          <span>&amp;</span>
          <Link
            href="https://github.com/6652410026ThayakornKoomphai"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground transition-colors underline underline-offset-2 whitespace-nowrap"
          >
            Thayakorn Koompai
          </Link>
        </div>
      </div>
    </footer>
  );
}
