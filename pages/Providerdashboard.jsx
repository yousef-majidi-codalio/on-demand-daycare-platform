import { Badge, Button, Card, CardBody, CardHeader } from "@heroui/react";
import React from "react";

export default function Providerdashboard() {
  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 flex flex-col gap-8">
          <section className="w-full">
      <h1 className="text-2xl font-bold text-[var(--color-text)] mb-4">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* At a glance */}
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-5">
      <p className="text-[var(--color-text)] font-semibold">At a glance</p>
      </CardHeader>
      <CardBody className="px-5 pt-0 pb-5">
      <div className="flex items-center justify-between">
      <span className="text-[var(--color-text)]/80 text-sm">Upcoming bookings</span>
      <Badge className="rounded-md bg-[var(--color-primary)]/15 text-[var(--color-primary)]">3</Badge>
      </div>
      <div className="flex items-center justify-between mt-2">
      <span className="text-[var(--color-text)]/80 text-sm">Earnings (30d)</span>
      <span className="text-[var(--color-text)] text-sm">$1,240</span>
      </div>
      </CardBody>
      </Card>

      {/* Requests preview */}
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-5 flex items-center justify-between">
      <p className="text-[var(--color-text)] font-semibold">Requests</p>
      <Button size="sm" variant="flat" className="rounded-xl bg-[var(--color-primary)]/15 text-[var(--color-primary)]">View all</Button>
      </CardHeader>
      <CardBody className="px-5 pt-0 pb-5 space-y-2">
      <div className="rounded-xl border border-[var(--color-border)] p-3 bg-[var(--color-background)]/60">
      <p className="text-[var(--color-text)] text-sm">Apr 20 • 1:00 PM - 5:00 PM</p>
      <p className="text-[var(--color-text)]/70 text-xs">Alex Morgan</p>
      </div>
      <div className="rounded-xl border border-[var(--color-border)] p-3 bg-[var(--color-background)]/60">
      <p className="text-[var(--color-text)] text-sm">Apr 23 • 9:00 AM - 1:00 PM</p>
      <p className="text-[var(--color-text)]/70 text-xs">Jamie Lee</p>
      </div>
      </CardBody>
      </Card>

      {/* Availability overview */}
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-5 flex items-center justify-between">
      <p className="text-[var(--color-text)] font-semibold">Availability</p>
      <Button size="sm" className="rounded-xl bg-[var(--color-primary)] text-white">Manage</Button>
      </CardHeader>
      <CardBody className="px-5 pt-0 pb-5 space-y-2">
      <div className="rounded-xl border border-[var(--color-border)] p-3 bg-[var(--color-background)]/60">
      <p className="text-[var(--color-text)] text-sm">This week</p>
      <p className="text-[var(--color-text)]/70 text-xs">4 open slots</p>
      </div>
      <div className="rounded-xl border border-[var(--color-border)] p-3 bg-[var(--color-background)]/60">
      <p className="text-[var(--color-text)] text-sm">Next week</p>
      <p className="text-[var(--color-text)]/70 text-xs">6 open slots</p>
      </div>
      </CardBody>
      </Card>
      </div>
      </section>

      </div>
    </div>
  );
}
