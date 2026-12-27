import { LogIn } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-warm-white/10 bg-forest-deep py-10 text-sage">
      <div className="mx-auto flex max-w-content flex-col items-center gap-4 px-6 text-center md:flex-row md:justify-between md:px-10 md:text-left">
        <div className="flex items-center gap-3">
          <span className="relative flex h-7 w-7 items-center justify-center">
            <span className="absolute inset-0 rotate-45 border border-gold/70" />
            <span className="h-1 w-1 rounded-full bg-gold" />
          </span>
          <span className="font-serif text-[15px] text-warm-white">
            Real Estate <span className="text-gold">Udhampur</span>
          </span>
        </div>
        <p className="text-[13px]">
          © {new Date().getFullYear()} Real Estate Udhampur. All rights
          reserved.
        </p>
        <a
          href="/admin/login"
          className="inline-flex items-center gap-2 text-[13px] transition-colors hover:text-gold"
        >
          <LogIn size={14} /> Admin login
        </a>
      </div>
    </footer>
  );
}
