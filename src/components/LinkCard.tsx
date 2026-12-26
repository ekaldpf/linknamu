import type { LinkItem } from "@/data/profile";

export function LinkCard({ link }: { link: LinkItem }) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex min-h-17 w-full md:min-h-16 items-center justify-center rounded-2xl border border-line bg-card shadow-md px-5 py-3 text-center font-medium break-keep transition hover:border-accent hover:text-accent hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      {link.title}
      <span className="sr-only"> (새 창에서 열림)</span>
    </a>
  );
}
