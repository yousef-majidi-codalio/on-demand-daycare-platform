
        import React from "react";
import { Card, CardHeader, CardBody, Button, Avatar, Badge } from "@heroui/react";
import { StarIcon, MapIcon } from "@heroicons/react/24/outline";
        export default function ProviderCard({ name, rating, reviews, experience, location, avatarUrl }) {
        return (
            <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl hover:shadow-[var(--color-primary)]/30 transition-all duration-300 hover:-translate-y-0.5">
    <CardHeader className="flex items-center gap-3 p-4">
    <Avatar src={avatarUrl} name={name} className="w-10 h-10" />
    <div className="flex-1 min-w-0">
    <p className="text-[var(--color-text)] font-semibold truncate">{name}</p>
    <div className="flex items-center gap-2 text-xs">
    <StarIcon className="w-4 h-4 text-[var(--color-accent)]" />
    <span className="text-[var(--color-text)]/80">{rating.toFixed(1)} • {reviews} reviews</span>
    </div>
    </div>
    <Badge className="rounded-lg bg-[var(--color-primary)]/15 text-[var(--color-primary)]">{experience} yrs</Badge>
    </CardHeader>
    <CardBody className="p-4 pt-0">
    <div className="flex items-center gap-2 text-sm mb-3">
    <MapIcon className="w-4 h-4 text-[var(--color-text)]/80" />
    <span className="text-[var(--color-text)]/80">{location}</span>
    </div>
    <div className="flex items-center justify-between gap-3">
    <Button size="sm" variant="flat" className="rounded-xl bg-[var(--color-primary)]/15 text-[var(--color-primary)]">View profile</Button>
    <Button size="sm" className="rounded-xl bg-[var(--color-primary)] text-white">Book now</Button>
    </div>
    </CardBody>
    </Card>
        );
        }
