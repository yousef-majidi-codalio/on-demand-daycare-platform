
        import React from "react";
import { Card, CardBody, Badge, Button } from "@heroui/react";
        export default function BookingListItem({ title, subtitle, status, onView, onCancel }) {
        return (
            <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
    <CardBody className="p-4 flex items-center justify-between gap-4">
    <div>
    <p className="text-[var(--color-text)] font-medium text-sm">{title}</p>
    <p className="text-[var(--color-text)]/80 text-xs">{subtitle}</p>
    </div>
    <div className="flex items-center gap-2">
    {status && <Badge className="rounded-md bg-[var(--color-primary)]/15 text-[var(--color-primary)]">{status}</Badge>}
    <Button size="sm" variant="flat" className="rounded-xl bg-[var(--color-primary)]/15 text-[var(--color-primary)]" onPress={onView}>View</Button>
    {onCancel && <Button size="sm" variant="bordered" className="rounded-xl border-[var(--color-border)] text-[var(--color-text)]" onPress={onCancel}>Cancel</Button>}
    </div>
    </CardBody>
    </Card>
        );
        }
