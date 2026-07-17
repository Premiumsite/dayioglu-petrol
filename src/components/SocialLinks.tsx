import { socials } from "@/lib/social";
import { SocialIcon } from "@/components/SocialIcon";

type SocialLinksProps = {
  size?: "sm" | "md";
  className?: string;
};

export function SocialLinks({ size = "sm", className = "" }: SocialLinksProps) {
  const dim = size === "sm" ? "h-8 w-8" : "h-10 w-10";

  return (
    <div className={`flex items-center gap-1.5 ${className}`}>
      {socials.map((s, i) => (
        <a
          key={s.id}
          href={s.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={s.label}
          style={{ animationDelay: `${i * 0.15}s` }}
          className={`social-chip social-shake grid ${dim} place-items-center rounded-full border border-[var(--line)] text-[var(--muted)]`}
        >
          <SocialIcon id={s.id} />
        </a>
      ))}
    </div>
  );
}
