import type { Profile } from "../types/portfolio";

interface SocialLinksProps {
  profile?: Profile;
  className?: string;
}

// Only renders links the profile actually has.
export default function SocialLinks({ profile, className }: SocialLinksProps) {
  if (!profile) return null;

  const items = [
    { href: profile.githubProfile, icon: "fa-brands fa-github", label: "GitHub" },
    { href: profile.linkedinProfile, icon: "fa-brands fa-linkedin", label: "LinkedIn" },
    {
      href: profile.email ? `mailto:${profile.email}` : undefined,
      icon: "fa-solid fa-envelope",
      label: "Email",
    },
  ].filter((i) => i.href);

  if (!items.length) return null;

  return (
    <div className={className}>
      {items.map((item) => (
        <a
          key={item.label}
          href={item.href}
          target={item.href!.startsWith("mailto:") ? undefined : "_blank"}
          rel="noopener noreferrer"
          aria-label={item.label}
        >
          <i className={item.icon}></i>
        </a>
      ))}
    </div>
  );
}
