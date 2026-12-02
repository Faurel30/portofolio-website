import type { ReactNode } from "react";

type Entry = {
  school: string;
  degree: string;
  detail: string;
  slug?: string;
  iconSrc?: string;
};

const ENTRIES: Entry[] = [
  {
    school: "SMAS Islam PB Soedirman 2 Bekasi",
    degree: "Senior High School",
    detail: "Avg Score: 89",
    iconSrc: "/education/pb-soedirman.jpg",
  },
  {
    school: "Universitas Esa Unggul",
    degree: "Information Technology",
    detail: "GPA: 3.75",
    iconSrc: "/education/esa-unggul.jpg",
  },
];

const ROW_HEIGHT = 64;

export function Education(): ReactNode {
  return (
    <div className="flex flex-col gap-3">
      <h3 className="text-foreground text-[15px] font-semibold tracking-tight">
        Education
      </h3>
      <div className="border-foreground/5 bg-foreground/2 dark:bg-foreground/5 relative rounded-4xl border p-2 sm:p-4">
        <ul className="flex flex-col gap-2">
          {ENTRIES.map((entry) => (
            <li
              key={entry.school}
              className="bg-background border-foreground/5 flex items-center gap-4 rounded-3xl border p-2"
              style={{ minHeight: ROW_HEIGHT }}
            >
              <SchoolLogo entry={entry} />
              <div className="flex min-w-0 flex-col">
                <span className="text-foreground text-[17px] font-semibold tracking-tight sm:text-[18px]">
                  {entry.school}
                </span>
                <span className="text-foreground/65 mt-0.5 text-[14px] tracking-tight sm:text-[15px]">
                  {entry.degree}
                  <span className="text-foreground/30 mx-2">•</span>
                  <span className="text-foreground/55">{entry.detail}</span>
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function SchoolLogo({ entry }: { entry: Entry }): ReactNode {
  const initials = entry.school.charAt(0);
  const hasImage = Boolean(entry.iconSrc || entry.slug);
  return (
    <span
      className={`inline-flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden ${
        hasImage
          ? "ring-foreground/8 bg-white p-1 ring-1 dark:ring-white/10"
          : "border-foreground/15 border"
      }`}
      aria-hidden="true"
      style={{ borderRadius: 14 }}
    >
      {entry.iconSrc ? (
        <img
          src={entry.iconSrc}
          alt=""
          width={36}
          height={36}
          className="h-full w-full object-contain"
          draggable={false}
        />
      ) : entry.slug ? (
        <img
          src={`https://cdn.simpleicons.org/${entry.slug}`}
          alt=""
          width={24}
          height={24}
          className="h-6 w-6"
          draggable={false}
        />
      ) : (
        <span className="text-foreground/60 text-[18px] font-semibold tracking-tight">
          {initials}
        </span>
      )}
    </span>
  );
}
