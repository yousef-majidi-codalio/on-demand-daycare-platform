
        import React from "react";
import { Card, CardBody, Button } from "@heroui/react";
        export default function EmptyState({ title, subtitle, actionLabel, onPrimaryAction }) {
        return (
            <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl text-center">
    <CardBody className="p-8">
    <h3 className="text-[var(--color-text)] font-semibold text-lg mb-2">{title}</h3>
    <p className="text-[var(--color-text)]/80 text-sm mb-4">{subtitle}</p>
    {actionLabel && <Button className="rounded-xl bg-[var(--color-primary)] text-white" onPress={onPrimaryAction}>{actionLabel}</Button>}
    </CardBody>
    </Card>
        );
        }
