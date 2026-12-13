import { HugeiconsIcon } from "@hugeicons/react";
import { Github01Icon } from "@hugeicons/core-free-icons";

const profile = "https://github.com/omidshabab";
const repo = "https://github.com/omidshabab/ts-lab";
const credit = "طراحی و توسعه توسط";

export function AuthorCard() {
  return (
    <div className="mt-3 flex flex-col gap-2 border-t pt-4 text-[13px]">
      <p className="text-fd-muted-foreground">{credit}</p>
      <p className="text-fd-foreground">
        امید شباب
        <span className="mx-1.5 text-fd-muted-foreground">/</span>
        <span dir="ltr">Omid Shabab</span>
      </p>
      <div className="flex flex-col gap-1.5">
        <a
          href={profile}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-fd-muted-foreground transition-colors hover:text-fd-foreground"
        >
          <HugeiconsIcon icon={Github01Icon} size={14} strokeWidth={1.6} />
          <span dir="ltr">github.com/omidshabab</span>
        </a>
        <a
          href={repo}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-fd-muted-foreground transition-colors hover:text-fd-foreground"
        >
          <span dir="ltr">github.com/omidshabab/ts-lab</span>
        </a>
      </div>
    </div>
  );
}

export function PageFooter() {
  return (
    <footer className="mt-12 flex flex-col gap-1 border-t pt-6 text-[13px] text-fd-muted-foreground">
      <p>
        {credit}{" "}
        <span className="text-fd-foreground">امید شباب</span>{" "}
        <span dir="ltr">(Omid Shabab).</span>
      </p>
      <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <a
          href={profile}
          target="_blank"
          rel="noreferrer"
          className="transition-colors hover:text-fd-foreground"
          dir="ltr"
        >
          github.com/omidshabab
        </a>
        <span aria-hidden>·</span>
        <a
          href={repo}
          target="_blank"
          rel="noreferrer"
          className="transition-colors hover:text-fd-foreground"
          dir="ltr"
        >
          github.com/omidshabab/ts-lab
        </a>
      </p>
    </footer>
  );
}
