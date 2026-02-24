
        import React from "react";
import { Card, CardBody, Avatar, Button } from "@heroui/react";
        export default function ChildProfileCard({ name, age, onEdit, onRemove }) {
        return (
            <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
    <CardBody className="p-4 flex items-center justify-between gap-4">
    <div className="flex items-center gap-3">
    <Avatar name={name} className="w-10 h-10" />
    <div>
    <p className="text-[var(--color-text)] font-medium text-sm">{name}</p>
    <p className="text-[var(--color-text)]/80 text-xs">{age} years old</p>
    </div>
    </div>
    <div className="flex items-center gap-2">
    <Button size="sm" variant="flat" className="rounded-xl bg-[var(--color-primary)]/15 text-[var(--color-primary)]" onPress={onEdit}>Edit</Button>
    <Button size="sm" variant="bordered" className="rounded-xl border-[var(--color-border)] text-[var(--color-text)]" onPress={onRemove}>Remove</Button>
    </div>
    </CardBody>
    </Card>
        );
        }
