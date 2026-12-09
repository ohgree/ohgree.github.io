import type { ReactNode } from "react";

import { ArrowIcon, GitHubIcon, NpmIcon, StarIcon } from "@/components/Icons";
import { compactNumber, languageColor, relativeTime } from "@/lib/format";
import type { Project } from "@/types";

type ProjectCardProps = {
  project: Project;
};

const MetaItem = ({ children }: { children: ReactNode }) => (
  <span className="text-ink/70 inline-flex items-center gap-1.5">{children}</span>
);

const ExternalLink = ({ href, children }: { href: string; children: ReactNode }) => (
  <a
    href={href}
    target="_blank"
    rel="noreferrer"
    className="text-ink hover:text-magenta inline-flex items-center gap-1.5 font-semibold underline underline-offset-4 transition-colors"
  >
    {children}
  </a>
);

export const ProjectCard = ({ project }: ProjectCardProps) => {
  const { repo, npm } = project;

  return (
    <div className="w-full pr-[5px] pb-[5px]">
      <article className="border-ink bg-bone text-ink shadow-hard flex w-full flex-col gap-3 rounded-sm border-[3px] p-6">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h3 className="type-display text-lg leading-tight">{project.name}</h3>
          {npm ? <span className="text-ink/70 font-mono text-[11px]">v{npm.version}</span> : null}
          {repo?.license ? (
            <span className="text-ink/70 font-mono text-[11px]">{repo.license}</span>
          ) : null}
        </div>

        <p className="text-[15px] leading-snug font-semibold">{project.tagline}</p>

        <p className="text-sm leading-relaxed">{project.blurb}</p>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-xs">
          {repo?.language ? (
            <MetaItem>
              <span
                aria-hidden="true"
                className="size-2.5 rounded-full"
                style={{ backgroundColor: languageColor(repo.language) }}
              />
              {repo.language}
            </MetaItem>
          ) : null}
          {repo && repo.stars > 0 ? (
            <MetaItem>
              <StarIcon className="size-3" />
              {compactNumber(repo.stars)}
            </MetaItem>
          ) : null}
          {npm?.weeklyDownloads ? (
            <MetaItem>{compactNumber(npm.weeklyDownloads)}/wk</MetaItem>
          ) : null}
          {repo ? <MetaItem>updated {relativeTime(repo.pushedAt)}</MetaItem> : null}
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-3 pt-2 font-mono text-xs">
          {project.links.map((link) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noreferrer"
              className="border-ink bg-hi shadow-hard-sm active:shadow-pressed inline-flex items-center gap-1.5 rounded-sm border-[3px] px-3 py-1.5 font-bold tracking-wider uppercase transition-[translate,box-shadow] duration-75 active:translate-0.5"
            >
              {link.label}
              <ArrowIcon className="size-3.5" />
            </a>
          ))}
          {repo ? (
            <ExternalLink href={repo.url}>
              <GitHubIcon className="size-3.5" />
              source
            </ExternalLink>
          ) : null}
          {npm ? (
            <ExternalLink href={npm.url}>
              <NpmIcon className="size-3.5" />
              npm
            </ExternalLink>
          ) : null}
        </div>
      </article>
    </div>
  );
};
