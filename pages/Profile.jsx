import { Avatar, Badge, Button, Card, CardBody, CardHeader } from "@heroui/react";
import React from "react";

export default function Profile() {
  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 flex flex-col gap-8">
          <section className="w-full">
      <h1 className="text-2xl font-bold text-[var(--color-text)] mb-4">Your profile</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* Profile summary */}
      <Card className="md:col-span-2 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-5 flex items-center gap-4">
      <Avatar src="https://i.pravatar.cc/100?img=13" className="w-14 h-14" />
      <div className="flex-1">
      <p className="text-[var(--color-text)] font-semibold">Alex Morgan</p>
      <p className="text-[var(--color-text)]/80 text-sm">Seattle, WA</p>
      <div className="mt-2 flex items-center gap-2">
      <Badge className="rounded-md bg-[var(--color-secondary)]/15 text-[var(--color-secondary)]">Parent</Badge>
      </div>
      </div>
      <Button className="rounded-xl bg-[var(--color-primary)] text-white">Edit profile</Button>
      </CardHeader>
      </Card>

      {/* Quick links */}
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-5 grid grid-cols-1 gap-3">
      <a className="rounded-xl border border-[var(--color-border)] p-3 hover:bg-[var(--color-primary)]/10 transition-colors text-[var(--color-text)]" href="/my-bookings">My bookings</a>
      <a className="rounded-xl border border-[var(--color-border)] p-3 hover:bg-[var(--color-primary)]/10 transition-colors text-[var(--color-text)]" href="/profile/children">Children</a>
      <a className="rounded-xl border border-[var(--color-border)] p-3 hover:bg-[var(--color-primary)]/10 transition-colors text-[var(--color-text)]" href="/profile/payments">Payments</a>
      </CardBody>
      </Card>
      </div>
      </section>
      </div>
    </div>
  );
}
