
        import React from "react";
import { Card, CardBody, Avatar, Badge } from "@heroui/react";
        export default function ReviewItem({ name, text, avatar, label }) {
        return (
            <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
    <CardBody className="p-4 flex items-start gap-3">
    <Avatar src={avatar} className="w-9 h-9" />
    <div className="flex-1">
    <div className="flex items-center gap-2">
    <p className="text-[var(--color-text)] font-medium text-sm">{name}</p>
    {label && <Badge className="rounded-md bg-[var(--color-primary)]/15 text-[var(--color-primary)]">{label}</Badge>}
    </div>
    <p className="text-[var(--color-text)]/80 text-sm mt-1">{text}</p>
    </div>
    </CardBody>
    </Card>
        );
        }
