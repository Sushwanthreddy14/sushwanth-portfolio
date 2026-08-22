import { profile } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-text-faint sm:flex-row">
        <p>
          © {new Date().getFullYear()} {profile.name}. Built from scratch, no templates.
        </p>
        <a href="#top" className="hover:text-text">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
