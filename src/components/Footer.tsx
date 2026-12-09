import { ArrowIcon } from "@/components/Icons";
import { absoluteDate } from "@/lib/format";

type FooterProps = {
  publicRepos: number;
  generatedAt: string;
};

export const Footer = ({ publicRepos, generatedAt }: FooterProps) => (
  <footer className="border-ink flex flex-col gap-3 border-t-[3px] pt-6 font-mono text-xs sm:flex-row sm:items-center sm:justify-between">
    <a
      href="https://github.com/ohgree?tab=repositories"
      target="_blank"
      rel="noreferrer"
      className="text-ink hover:text-bone inline-flex items-center gap-1.5 font-semibold underline underline-offset-4 transition-colors"
    >
      all {publicRepos} public repos on GitHub
      <ArrowIcon className="size-3.5" />
    </a>
    <p className="text-ink">metadata refreshed {absoluteDate(generatedAt)}</p>
  </footer>
);
