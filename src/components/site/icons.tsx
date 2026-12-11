type P = { className?: string | undefined };
const base = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, viewBox: "0 0 24 24" };
export const ToothIcon = ({ className }: P) => (
  <svg {...base} className={className} aria-hidden><path d="M12 5.5C10.3 4 5.6 3.4 4.9 7.6c-.4 2.7.7 4.4 1.3 7 .6 2.7 1 4.9 2.2 4.9s1.5-4 3.6-4 2.4 4 3.6 4 1.6-2.2 2.2-4.9c.6-2.6 1.7-4.3 1.3-7C18.4 3.4 13.7 4 12 5.5z"/></svg>
);
const icons: Record<string, (p: P) => React.ReactElement> = {
  tooth: ToothIcon,
  braces: ({ className }) => (<svg {...base} className={className} aria-hidden><rect x="3" y="9" width="5" height="6" rx="1"/><rect x="9.5" y="9" width="5" height="6" rx="1"/><rect x="16" y="9" width="5" height="6" rx="1"/><path d="M2 12h20"/></svg>),
  implant: ({ className }) => (<svg {...base} className={className} aria-hidden><path d="M7 4c2-1 8-1 10 0 1 2 0 5-2 6H9C7 9 6 6 7 4z"/><path d="M9 13h6M9.5 16h5M10 19h4M12 10v11"/></svg>),
  sparkle: ({ className }) => (<svg {...base} className={className} aria-hidden><path d="M10 7C8.6 5.8 4.8 5.3 4.2 8.8c-.3 2.2.6 3.6 1.1 5.8.5 2.2.8 4 1.8 4s1.2-3.3 2.9-3.3 2 3.3 3 3.3 1.3-1.8 1.8-4c.3-1.3.8-2.3 1.1-3.4"/><path d="M18 3v4M16 5h4"/></svg>),
  root: ({ className }) => (<svg {...base} className={className} aria-hidden><path d="M12 5C10.3 3.6 5.8 3 5.2 7c-.4 2.4.6 4 1.1 6.3L8 21l2.5-5h3L16 21l1.7-7.7c.5-2.3 1.5-3.9 1.1-6.3C18.2 3 13.7 3.6 12 5z"/></svg>),
  child: ({ className }) => (<svg {...base} className={className} aria-hidden><circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4 4 0 0 0 7 0M9 9.5h.01M15 9.5h.01"/></svg>),
};
export function ServiceIcon({ name, className }: { name: string; className?: string | undefined }) {
  const I = icons[name] ?? ToothIcon;
  return <I className={className} />;
}
