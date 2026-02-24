
        import React from "react";
import { Card, CardBody, Badge, Button } from "@heroui/react";
import { CalendarIcon, ClockIcon } from "@heroicons/react/24/outline";
        export default function AvailabilitySlotItem({ date, time, onSelect, onRemove }) {
        return (
            <Card className="bg-[var(--color-background)]/60 border border-[var(--color-border)] rounded-2xl">
    <CardBody className="p-3 flex items-center justify-between gap-3">
    <div className="flex items-center gap-2">
    <CalendarIcon className="w-4 h-4 text-[var(--color-text)]/80" />
    <span className="text-[var(--color-text)] text-sm">{date}</span>
    </div>
    <div className="flex items-center gap-2">
    <ClockIcon className="w-4 h-4 text-[var(--color-text)]/80" />
    <span className="text-[var(--color-text)] text-sm">{time}</span>
    </div>
    <div className="flex items-center gap-2">
    <Badge className="rounded-md bg-[var(--color-primary)]/15 text-[var(--color-primary)]">Open</Badge>
    {onSelect && <Button size="sm" className="rounded-xl bg-[var(--color-primary)] text-white" onPress={onSelect}>Select</Button>}
    {onRemove && <Button size="sm" variant="bordered" className="rounded-xl border-[var(--color-border)] text-[var(--color-text)]" onPress={onRemove}>Remove</Button>}
    </div>
    </CardBody>
    </Card>
        );
        }
