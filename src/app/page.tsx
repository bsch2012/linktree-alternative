import type { CSSProperties } from "react";
import { siteConfig, withBasePath } from "@/config/site.config";
import { SocialIcon, platformLabel } from "@/components/SocialIcon";

export default function Home() {
  const { profile, theme, links, socials, footer } = siteConfig;

  const pageStyle: CSSProperties = {
    background: theme.background,
    color: theme.foreground,
    // expose theme as CSS vars so child components can consume them
    ["--site-fg" as string]: theme.foreground,
    ["--site-muted" as string]: theme.muted,
    ["--site-card" as string]: theme.cardBackground,
    ["--site-card-hover" as string]: theme.cardHover,
    ["--site-card-border" as string]: theme.cardBorder,
    ["--site-accent" as string]: theme.accent,
    ["--site-accent-fg" as string]: theme.accentForeground,
  };

  return (
    <main
      style={pageStyle}
      className="flex min-h-dvh w-full justify-center px-5 py-10 sm:py-16"
    >
      <div className="site-anim flex w-full max-w-[560px] flex-col items-center text-center">
        {profile.avatar && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={withBasePath(profile.avatar)}
            alt={profile.name}
            width={96}
            height={96}
            className="mb-5 h-24 w-24 rounded-full object-cover shadow-lg"
            style={{ border: `2px solid ${theme.cardBorder}` }}
          />
        )}

        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          {profile.name}
        </h1>

        {profile.handle && (
          <p className="mt-1 text-sm" style={{ color: theme.muted }}>
            {profile.handle}
          </p>
        )}

        {profile.bio && (
          <p
            className="mt-3 max-w-[42ch] text-[15px] leading-relaxed"
            style={{ color: theme.muted }}
          >
            {profile.bio}
          </p>
        )}

        <div className="mt-8 flex w-full flex-col gap-3">
          {links.map((link, idx) => {
            const featured = link.featured === true;
            const bg = featured ? theme.accent : theme.cardBackground;
            const fg = featured ? theme.accentForeground : theme.foreground;
            const border = featured ? theme.accent : theme.cardBorder;
            const hoverBg = featured ? theme.accent : theme.cardHover;

            const style: CSSProperties = {
              backgroundColor: bg,
              color: fg,
              borderColor: border,
              ["--link-hover-bg" as string]: hoverBg,
            };

            return (
              <a
                key={`${link.url}-${idx}`}
                href={link.url}
                target={link.url.startsWith("http") ? "_blank" : undefined}
                rel={
                  link.url.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                style={style}
                className="group relative flex w-full items-center gap-3 rounded-2xl border px-5 py-4 text-left text-[15px] font-medium transition-all duration-150 hover:-translate-y-0.5 hover:[background-color:var(--link-hover-bg)] hover:shadow-md active:translate-y-0"
              >
                {link.icon && (
                  <span
                    className="flex h-8 w-8 shrink-0 items-center justify-center text-lg"
                    aria-hidden="true"
                  >
                    {link.icon}
                  </span>
                )}
                <span className="flex min-w-0 flex-1 flex-col items-start">
                  <span className="truncate">{link.label}</span>
                  {link.description && (
                    <span
                      className="text-xs font-normal opacity-80"
                      style={
                        featured ? undefined : { color: theme.muted }
                      }
                    >
                      {link.description}
                    </span>
                  )}
                </span>
                <span
                  aria-hidden="true"
                  className="shrink-0 text-sm opacity-60 transition-transform duration-150 group-hover:translate-x-0.5"
                >
                  →
                </span>
              </a>
            );
          })}
        </div>

        {socials.length > 0 && (
          <nav
            aria-label="Social links"
            className="mt-8 flex flex-wrap items-center justify-center gap-2"
          >
            {socials.map((s, idx) => (
              <a
                key={`${s.platform}-${idx}`}
                href={s.url}
                target={s.url.startsWith("http") ? "_blank" : undefined}
                rel={
                  s.url.startsWith("http") ? "noopener noreferrer" : undefined
                }
                aria-label={s.label ?? platformLabel(s.platform)}
                title={s.label ?? platformLabel(s.platform)}
                style={{
                  borderColor: theme.cardBorder,
                  backgroundColor: theme.cardBackground,
                  color: theme.foreground,
                  ["--link-hover-bg" as string]: theme.cardHover,
                }}
                className="flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-150 hover:-translate-y-0.5 hover:[background-color:var(--link-hover-bg)] [&>svg]:h-[18px] [&>svg]:w-[18px]"
              >
                <SocialIcon platform={s.platform} />
              </a>
            ))}
          </nav>
        )}

        {footer.text && (
          <footer
            className="mt-10 text-xs"
            style={{ color: theme.muted }}
          >
            {footer.text}
          </footer>
        )}
      </div>
    </main>
  );
}
