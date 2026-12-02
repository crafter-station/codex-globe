"use client";

import type { Ambassador, CityCluster } from "@/data/ambassadors";
import { GithubLogo } from "./logos/github";
import { TwitterLogo } from "./logos/twitter";
import { LinkedinLogo } from "./logos/linkedin";
import { ThreadsLogo } from "./logos/threads";

function PopoverSocials({ ambassador }: { ambassador: Ambassador }) {
  const hasAny =
    ambassador.github ||
    ambassador.twitter ||
    ambassador.linkedin ||
    ambassador.threads ||
    ambassador.website;
  if (!hasAny) return null;

  return (
    <div className="flex items-center gap-1.5">
      {ambassador.github && (
        <a
          href={`https://github.com/${ambassador.github}`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="text-muted-foreground hover:text-foreground transition-colors"
          aria-label={`${ambassador.name} on GitHub`}
        >
          <GithubLogo className="w-3 h-3" />
        </a>
      )}
      {ambassador.twitter && (
        <a
          href={`https://x.com/${ambassador.twitter}`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="text-muted-foreground hover:text-foreground transition-colors"
          aria-label={`${ambassador.name} on X`}
        >
          <TwitterLogo className="w-3 h-3" />
        </a>
      )}
      {ambassador.linkedin && (
        <a
          href={ambassador.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="text-muted-foreground hover:text-foreground transition-colors"
          aria-label={`${ambassador.name} on LinkedIn`}
        >
          <LinkedinLogo className="w-3 h-3" colorScheme="grayscale" />
        </a>
      )}
      {ambassador.threads && (
        <a
          href={`https://www.threads.net/@${ambassador.threads}`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="text-muted-foreground hover:text-foreground transition-colors"
          aria-label={`${ambassador.name} on Threads`}
        >
          <ThreadsLogo className="w-3 h-3" />
        </a>
      )}
      {ambassador.website && (
        <a
          href={ambassador.website}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="text-muted-foreground hover:text-foreground transition-colors"
          aria-label={`${ambassador.name}'s website`}
        >
          <svg
            className="w-3 h-3"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.6}
          >
            <circle cx="12" cy="12" r="10" />
            <path d="M2 12h20" />
            <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
          </svg>
        </a>
      )}
    </div>
  );
}

interface CityPopoverCardProps {
  cluster: CityCluster;
  selected: Ambassador | null | undefined;
  isSelectedCity: boolean;
  onSelectAmbassador?: (ambassador: Ambassador | null) => void;
}

export function CityPopoverCard({
  cluster,
  selected,
  isSelectedCity,
  onSelectAmbassador,
}: CityPopoverCardProps) {
  return (
    <div className="w-[248px] max-w-[82vw] rounded-xl border border-border bg-popover/95 text-popover-foreground backdrop-blur-md shadow-xl overflow-hidden">
      <div className="flex items-center justify-between gap-2 px-3 py-2 border-b border-border/70">
        <div className="flex items-center gap-2 min-w-0">
          <span
            className={`fi fi-${cluster.country.toLowerCase()} fis rounded-sm shrink-0`}
            style={{ width: 18, height: 13 }}
          />
          <div className="min-w-0">
            <p className="text-xs font-semibold truncate leading-tight">
              {cluster.city}, {cluster.country}
            </p>
            <p className="text-[10px] text-muted-foreground leading-tight">
              {cluster.ambassadors.length}{" "}
              {cluster.ambassadors.length === 1 ? "ambassador" : "ambassadors"}
            </p>
          </div>
        </div>
        {isSelectedCity && (
          <button
            type="button"
            onClick={() => onSelectAmbassador?.(null)}
            className="text-muted-foreground hover:text-foreground text-xs px-1.5 py-0.5 rounded hover:bg-secondary transition-colors"
            aria-label="Clear selection"
          >
            ×
          </button>
        )}
      </div>

      <div className="max-h-44 overflow-y-auto divide-y divide-border/50">
        {cluster.ambassadors.map((amb) => {
          const isSelAmb = selected?.name === amb.name;
          return (
            <div
              key={amb.name}
              onClick={() => onSelectAmbassador?.(isSelAmb ? null : amb)}
              className={`flex items-center justify-between gap-2 px-3 py-2 cursor-pointer transition-colors ${
                isSelAmb ? "bg-amber-500/15" : "hover:bg-accent/70"
              }`}
            >
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-medium truncate">
                    {amb.name}
                  </span>
                  {amb.isRegionalLead && (
                    <span className="shrink-0 px-1 py-0.5 rounded bg-sky-500/15 text-sky-500 text-[9px] font-semibold uppercase tracking-wide">
                      Lead
                    </span>
                  )}
                </div>
                <p className="text-[10px] text-muted-foreground font-mono">
                  {amb.timezone}
                </p>
              </div>
              <PopoverSocials ambassador={amb} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
