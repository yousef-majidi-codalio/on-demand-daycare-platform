
        import React from "react";
import { Badge } from "@heroui/react";
        export default function StatusBadge({ variant = 'primary', children }) {
        return (
            <Badge className={`rounded-md ${variant === 'success' ? 'bg-[var(--color-secondary)]/15 text-[var(--color-secondary)]' : variant === 'danger' ? 'bg-[var(--color-accent)]/15 text-[var(--color-accent)]' : 'bg-[var(--color-primary)]/15 text-[var(--color-primary)]'}`}>{children}</Badge>
        );
        }
