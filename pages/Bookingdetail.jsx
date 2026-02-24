import { useParams } from "react-router-dom";
import { Avatar, Badge, Button, Card, CardBody, CardHeader } from "@heroui/react";
import React from "react";

export default function Bookingdetail() {
  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 flex flex-col gap-8">
          <section className="w-full">
      <h1 className="text-2xl font-bold text-[var(--color-text)] mb-4">Booking details</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Booking Header */}
      <Card className="md:col-span-2 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-5 flex items-center justify-between">
      <div>
      <p className="text-[var(--color-text)] font-semibold">Emma Johnson • Apr 20</p>
      <p className="text-[var(--color-text)]/80 text-sm">1:00 PM - 5:00 PM</p>
      </div>
      <div className="flex items-center gap-2">
      <Badge className="rounded-md bg-[var(--color-primary)]/15 text-[var(--color-primary)]">Upcoming</Badge>
      <Button variant="flat" className="rounded-xl bg-[var(--color-primary)]/15 text-[var(--color-primary)]">Message</Button>
      <Button variant="bordered" className="rounded-xl border-[var(--color-border)] text-[var(--color-text)]">Cancel</Button>
      </div>
      </CardHeader>
      </Card>

      {/* Caregiver Info */}
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-5 flex items-center gap-4">
      <Avatar src="https://i.pravatar.cc/80?img=47" className="w-12 h-12" />
      <div>
      <p className="text-[var(--color-text)] font-medium">Emma Johnson</p>
      <p className="text-[var(--color-text)]/80 text-sm">6 yrs experience • Seattle, WA</p>
      <Button size="sm" variant="flat" className="mt-2 rounded-xl bg-[var(--color-primary)]/15 text-[var(--color-primary)]">View profile</Button>
      </div>
      </CardBody>
      </Card>

      {/* Child Info */}
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-5">
      <p className="text-[var(--color-text)] font-medium">Child</p>
      <p className="text-[var(--color-text)]/80 text-sm">Avery • 2 years old • No allergies</p>
      </CardBody>
      </Card>

      {/* Timeline */}
      <Card className="md:col-span-2 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-5 space-y-3">
      <p className="text-[var(--color-text)] font-medium">Updates</p>
      <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-background)]/60 p-4">
      <p className="text-[var(--color-text)] text-sm">Booking confirmed</p>
      <p className="text-[var(--color-text)]/70 text-xs mt-1">Apr 15, 9:30 AM</p>
      </div>
      <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-background)]/60 p-4">
      <p className="text-[var(--color-text)] text-sm">Message sent to caregiver</p>
      <p className="text-[var(--color-text)]/70 text-xs mt-1">Apr 16, 1:10 PM</p>
      </div>
      </CardBody>
      </Card>
      </div>
      </section>

      </div>
    </div>
  );
}
