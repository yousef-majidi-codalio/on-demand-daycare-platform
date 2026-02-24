import { useParams } from "react-router-dom";
import { CalendarIcon, ChatBubbleLeftIcon, ClockIcon, ShareIcon, StarIcon } from "@heroicons/react/24/outline";
import { Avatar, Badge, Button, Card, CardBody, CardHeader, Input, Pagination, Select, SelectItem } from "@heroui/react";
import React, { useMemo, useState } from "react";

export default function Daycaredetail() {
    const slots = useMemo(() => [
      { date: "Mon, Apr 20", time: "9:00 AM - 1:00 PM" },
      { date: "Tue, Apr 21", time: "1:00 PM - 5:00 PM" },
      { date: "Wed, Apr 22", time: "9:00 AM - 1:00 PM" },
      { date: "Thu, Apr 23", time: "5:00 PM - 9:00 PM" }
    ], []);
    const allReviews = useMemo(() => [
      { name: "Alex", text: "Great experience! Our child loved the activities.", avatar: "https://i.pravatar.cc/40?img=11" },
      { name: "Priya", text: "Professional and caring. Highly recommend.", avatar: "https://i.pravatar.cc/40?img=22" },
      { name: "Mike", text: "Very reliable and communicative.", avatar: "https://i.pravatar.cc/40?img=33" },
      { name: "Sarah", text: "Felt safe and informed at all times.", avatar: "https://i.pravatar.cc/40?img=44" }
    ], []);
    const [revPage, setRevPage] = useState(1);
    const perRev = 3;
    const revPages = Math.max(1, Math.ceil(allReviews.length / perRev));
    const reviewsPage = useMemo(() => allReviews.slice((revPage - 1) * perRev, (revPage - 1) * perRev + perRev), [allReviews, revPage]);
    const [date, setDate] = useState("");
    const [time, setTime] = useState("");
    const submitBooking = () => {
      console.log("booking submitted", { date, time });
    };
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 flex flex-col gap-8">
          <section className="w-full">
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-6 flex items-center gap-4">
      <Avatar src="https://i.pravatar.cc/150?img=47" className="w-14 h-14" />
      <div className="flex-1">
      <h1 className="text-xl md:text-2xl font-semibold text-[var(--color-text)]">Emma Johnson</h1>
      <div className="flex items-center gap-2 text-sm">
      <StarIcon className="w-5 h-5 text-[var(--color-accent)]" />
      <span className="text-[var(--color-text)]/80">4.9 • 128 reviews • 6 yrs exp</span>
      </div>
      <div className="mt-2 flex items-center gap-2">
      <Badge className="rounded-md bg-[var(--color-secondary)]/15 text-[var(--color-secondary)]">First aid</Badge>
      <Badge className="rounded-md bg-[var(--color-primary)]/15 text-[var(--color-primary)]">CPR</Badge>
      </div>
      </div>
      <div className="flex gap-2">
      <Button variant="flat" className="rounded-xl bg-[var(--color-primary)]/15 text-[var(--color-primary)]"><ChatBubbleLeftIcon className="w-4 h-4 text-[var(--color-primary)] mr-1" />Message</Button>
      <Button variant="bordered" className="rounded-xl border-[var(--color-border)] text-[var(--color-text)]"><ShareIcon className="w-4 h-4 text-[var(--color-text)] mr-1" />Share</Button>
      </div>
      </CardHeader>
      </Card>
      </section>

  <section className="w-full">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Left: About + Availability + Reviews */}
      <div className="lg:col-span-2 space-y-6">
      {/* About Provider */}
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-5">
      <h3 className="text-[var(--color-text)] font-semibold text-lg">About Emma</h3>
      </CardHeader>
      <CardBody className="pt-0 px-5 pb-5">
      <p className="text-[var(--color-text)]/80 text-sm">I’m a certified caregiver with 6+ years of experience caring for infants and toddlers. I focus on safety, development, and creating a fun, nurturing environment.</p>
      </CardBody>
      </Card>

      {/* Availability Slots */}
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-5 flex items-center justify-between">
      <h3 className="text-[var(--color-text)] font-semibold text-lg">Available slots</h3>
      <Badge className="rounded-md bg-[var(--color-primary)]/15 text-[var(--color-primary)]">This week</Badge>
      </CardHeader>
      <CardBody className="px-5 pt-0 pb-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {slots.map((s, i) => (
      <div key={i} className="flex items-center justify-between rounded-xl border border-[var(--color-border)] bg-[var(--color-background)]/60 px-4 py-3">
      <div className="flex items-center gap-2">
      <CalendarIcon className="w-4 h-4 text-[var(--color-text)]/80" />
      <span className="text-[var(--color-text)] text-sm">{s.date}</span>
      </div>
      <div className="flex items-center gap-2">
      <ClockIcon className="w-4 h-4 text-[var(--color-text)]/80" />
      <span className="text-[var(--color-text)] text-sm">{s.time}</span>
      </div>
      <Button size="sm" className="rounded-xl bg-[var(--color-primary)] text-white">Select</Button>
      </div>
      ))}
      </div>
      </CardBody>
      </Card>

      {/* Reviews */}
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-5">
      <h3 className="text-[var(--color-text)] font-semibold text-lg">Reviews</h3>
      </CardHeader>
      <CardBody className="px-5 pt-0 pb-5">
      <div className="space-y-4">
      {reviewsPage.map((r, i) => (
      <div key={i} className="flex items-start gap-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-background)]/60 p-4">
      <Avatar src={r.avatar} className="w-9 h-9" />
      <div className="flex-1">
      <p className="text-[var(--color-text)] font-medium text-sm">{r.name}</p>
      <p className="text-[var(--color-text)]/80 text-sm mt-1">{r.text}</p>
      </div>
      </div>
      ))}
      </div>
      <div className="flex justify-center mt-4">
      <Pagination total={revPages} page={revPage} onChange={setRevPage} className="text-[var(--color-text)]" />
      </div>
      </CardBody>
      </Card>
      </div>

      {/* Right: Booking widget */}
      <div className="space-y-6">
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl sticky top-24">
      <CardHeader className="p-5">
      <h3 className="text-[var(--color-text)] font-semibold text-lg">Book Emma</h3>
      </CardHeader>
      <CardBody className="px-5 pt-0 pb-5 space-y-4">
      <Input label="Date" labelPlacement="outside-top" placeholder="YYYY-MM-DD" value={date} onValueChange={setDate} classNames={{ inputWrapper: "input-focus-primary bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl", label: "text-[var(--color-text)]", input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60" }} />
      <Select label="Time" labelPlacement="outside-top" selectedKeys={time ? [time] : []} onSelectionChange={(keys) => setTime(Array.from(keys)[0] || "")} classNames={{ trigger: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl h-12", popoverContent: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl", label: "text-[var(--color-text)]" }}>
      <SelectItem key="9am">9:00 AM</SelectItem>
      <SelectItem key="1pm">1:00 PM</SelectItem>
      <SelectItem key="5pm">5:00 PM</SelectItem>
      </Select>
      <Button onPress={submitBooking} className="rounded-xl bg-[var(--color-primary)] text-white w-full">Confirm booking</Button>
      <p className="text-[var(--color-text)]/70 text-xs text-center">You won’t be charged until your booking is confirmed.</p>
      </CardBody>
      </Card>
      </div>
      </div>
      </section>

      </div>
    </div>
  );
}
