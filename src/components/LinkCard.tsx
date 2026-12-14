import type { LinkItem } from "@/data/profile";

export default function LinkCard({ link }: { link: LinkItem }) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex h-14 w-full items-center justify-center rounded-xl border-2 border-zinc-900 bg-white px-5 text-base font-semibold text-zinc-900 transition hover:-translate-y-0.5 hover:bg-zinc-900 hover:text-white active:translate-y-0 dark:border-zinc-100 dark:bg-zinc-950 dark:text-zinc-100 dark:hover:bg-zinc-100 dark:hover:text-zinc-900"
    >
      {link.title}
    </a>
  );
}
