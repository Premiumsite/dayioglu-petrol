import type { SocialId } from "@/lib/social";

const paths: Record<SocialId, React.ReactNode> = {
  linkedin: (
    <path d="M6.5 9.5H9v9H6.5v-9ZM7.75 5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM11.5 9.5h2.4v1.23h.03c.33-.63 1.15-1.3 2.37-1.3 2.54 0 3.01 1.67 3.01 3.84V18.5H16.8v-4.42c0-1.05-.02-2.4-1.46-2.4-1.46 0-1.69 1.14-1.69 2.32V18.5H11.5v-9Z" />
  ),
  instagram: (
    <>
      <rect x="5.5" y="5.5" width="13" height="13" rx="3.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="3.2" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="16.2" cy="7.8" r="1" />
    </>
  ),
  facebook: (
    <path d="M14.5 9.5h2V7h-2c-1.9 0-3.5 1.3-3.5 3.4V12H9v2.5h2v6h2.8v-6h2.1l.6-2.5h-2.7v-.9c0-.6.3-1.1 1.2-1.1Z" />
  ),
  youtube: (
    <>
      <path d="M19.6 8.4a2.2 2.2 0 0 0-1.55-1.56C16.7 6.5 12 6.5 12 6.5s-4.7 0-6.05.34A2.2 2.2 0 0 0 4.4 8.4 23 23 0 0 0 4 12a23 23 0 0 0 .4 3.6 2.2 2.2 0 0 0 1.55 1.56C7.3 17.5 12 17.5 12 17.5s4.7 0 6.05-.34a2.2 2.2 0 0 0 1.55-1.56A23 23 0 0 0 20 12a23 23 0 0 0-.4-3.6Z" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <path d="M10.6 14.3V9.7L14.6 12l-4 2.3Z" />
    </>
  ),
  x: (
    <path d="M7 6.5h2.4l2.7 3.7L15.4 6.5H18l-4.1 5.1L18.2 17.5h-2.4l-3-4.1-3.3 4.1H7l4.4-5.4L7 6.5Z" />
  ),
};

export function SocialIcon({
  id,
  className = "h-[18px] w-[18px]",
}: {
  id: SocialId;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden fill="currentColor">
      {paths[id]}
    </svg>
  );
}
