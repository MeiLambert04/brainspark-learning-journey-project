import { createLink, type LinkComponent } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { UI } from "@/lib/i18n";
import { useProgress } from "@/lib/progress";

const BackAnchor = forwardRef<HTMLAnchorElement, ComponentPropsWithoutRef<"a">>(
  function BackAnchor({ children, className, ...props }, ref) {
    return (
      <a {...props} ref={ref} className={cn("page-back-link", className)}>
        <ArrowLeft aria-hidden /> {children}
      </a>
    );
  },
);

export const PageBackLink: LinkComponent<typeof BackAnchor> = createLink(BackAnchor);

export function PageTitle({
  title,
  icon,
  eyebrow,
  description,
  back,
  relatedLink,
  actions,
}: {
  title: ReactNode;
  icon: ReactNode;
  eyebrow?: ReactNode;
  description?: ReactNode;
  back?: ReactNode;
  relatedLink?: ReactNode;
  actions?: ReactNode;
}) {
  const { t } = useProgress();

  return (
    <header className="page-title">
      <div className="page-title-links">
        {back ?? <PageBackLink to="/">{t(UI.home)}</PageBackLink>}
        {relatedLink}
      </div>
      <div className="page-title-panel">
        <span className="page-title-icon" aria-hidden>{icon}</span>
        <div className="page-title-copy">
          {eyebrow && <div className="page-title-eyebrow">{eyebrow}</div>}
          <h1>{title}</h1>
          {description && <div className="page-title-description">{description}</div>}
        </div>
        {actions && <div className="page-title-actions">{actions}</div>}
      </div>
    </header>
  );
}
