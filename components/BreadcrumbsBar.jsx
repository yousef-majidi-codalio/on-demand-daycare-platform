
        import React, { useMemo } from "react";
import { Breadcrumbs, BreadcrumbItem } from "@heroui/react";
import { Link, useLocation } from "react-router-dom";
        export default function BreadcrumbsBar({ c }) {
  const location = useLocation();
  const crumbs = useMemo(() => {
  const parts = location.pathname.split('/').filter(Boolean);
  let acc = '';
  return parts.map((p) => {
  acc += `/${p}`;
  return { label: p.replace(/[-_]/g, ' '), href: acc };
  });
  }, [location.pathname]);
        return (
            <div className="py-2">
    <Breadcrumbs classNames={{ list: "bg-[var(--color-background)]/60 rounded-xl p-2 border border-[var(--color-border)]", item: "text-[var(--color-text)]", separator: "text-[var(--color-text)]/60" }}>
    <BreadcrumbItem key="home"><Link to="/" className="text-[var(--color-text)]">Home</Link></BreadcrumbItem>
    {crumbs.map((c, idx) => (
    <BreadcrumbItem key={idx}>
    {idx < crumbs.length - 1 ? (
    <Link to={c.href} className="text-[var(--color-text)]">{c.label}</Link>
    ) : (
    <span className="text-[var(--color-text)]/80">{c.label}</span>
    )}
    </BreadcrumbItem>
    ))}
    </Breadcrumbs>
    </div>
        );
        }
