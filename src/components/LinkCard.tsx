import type { LinkItem } from "@/data/profile";

export function LinkCard({ link }: { link: LinkItem }) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex min-h-16 w-full items-center justify-center rounded-3xl border border-line bg-card px-6 py-4 text-center font-semibold break-keep shadow-glass backdrop-blur-lg backdrop-saturate-150 transition duration-200 hover:-translate-y-0.5 hover:bg-card-hover hover:shadow-glass-hover motion-reduce:hover:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      {link.title}
      <span className="sr-only"> (새 창에서 열림)</span>
    </a>
  );
}
