import ProviderCard from "../components/ProviderCard";
import { AdjustmentsHorizontalIcon, CalendarIcon, CheckIcon, MagnifyingGlassIcon, ShieldCheckIcon, StarIcon } from "@heroicons/react/24/outline";
import { Avatar, Badge, Button, Card, CardBody, CardFooter, CardHeader, Input } from "@heroui/react";
import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Landing() {
    const [search, setSearch] = useState("");
    const handleSearch = () => {
      // no-op for now, routing happens on CTA click
    };
    const featured = [
      { name: "Emma Johnson", rating: 4.9, reviews: 128, experience: 6, location: "Seattle, WA", avatarUrl: "https://i.pravatar.cc/150?img=47" },
      { name: "Carlos Ramirez", rating: 4.8, reviews: 98, experience: 5, location: "Austin, TX", avatarUrl: "https://i.pravatar.cc/150?img=12" },
      { name: "Sofia Lee", rating: 5.0, reviews: 156, experience: 7, location: "Boston, MA", avatarUrl: "https://i.pravatar.cc/150?img=3" }
    ];
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 flex flex-col gap-10">
          <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)] p-8 md:p-12">
      <div className="absolute inset-0 opacity-20 pointer-events-none" aria-hidden="true"></div>
      <div className="relative z-10 max-w-5xl mx-auto text-center flex flex-col items-center gap-6">
      <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[var(--color-text)]">Find trusted daycare on-demand</h1>
      <p className="text-base md:text-lg text-[var(--color-text)]/90 max-w-2xl">Book vetted caregivers near you in minutes. Flexible, safe, and reliable childcare when you need it.</p>
      <div className="w-full max-w-2xl flex flex-col sm:flex-row gap-3 mt-2">
      <Input
      aria-label="Search caregivers"
      placeholder="Search by city, zip, or caregiver name"
      value={search}
      onValueChange={setSearch}
      classNames={{
      base: "flex-1",
      inputWrapper: "input-focus-primary bg-[var(--color-background)]/90 border border-[var(--color-border)] rounded-xl",
      input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/70"
      }}
      startContent={<MagnifyingGlassIcon className="w-4 h-4 text-[var(--color-text)]" />}
      onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
      />
      <Link to="/daycares" className="sm:self-stretch">
      <Button size="md" className="h-full w-full sm:w-auto rounded-xl bg-[var(--color-background)] text-[var(--color-primary)] font-semibold hover:bg-[var(--color-surface)] shadow-primary px-6 transition-colors">Search</Button>
      </Link>
      </div>
      <div className="flex items-center gap-4 mt-2">
      <span className="text-[var(--color-text)]/90 text-sm">Background checks</span>
      <span className="text-[var(--color-text)]/90 text-sm">Verified reviews</span>
      <span className="text-[var(--color-text)]/90 text-sm">Secure payments</span>
      </div>
      </div>
      </section>
  <section className="w-full">
      <h2 className="text-2xl md:text-3xl font-bold text-[var(--color-text)] text-center mb-8">How it works</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* Step 1 */}
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-5 flex items-center gap-3">
      <div className="w-9 h-9 rounded-xl bg-[var(--color-primary)]/15 flex items-center justify-center">
      <AdjustmentsHorizontalIcon className="w-5 h-5 text-[var(--color-primary)]" />
      </div>
      <p className="text-[var(--color-text)] font-semibold">Tell us what you need</p>
      <Badge className="ml-auto rounded-md bg-[var(--color-primary)]/15 text-[var(--color-primary)]">Step 1</Badge>
      </CardHeader>
      <CardBody className="px-5 pt-0 pb-5">
      <p className="text-[var(--color-text)]/80 text-sm">Set your location, timing, and any special requirements.</p>
      </CardBody>
      <CardFooter className="px-5 pb-5 pt-0">
      <Button size="sm" variant="flat" className="rounded-xl bg-[var(--color-primary)]/15 text-[var(--color-primary)]">Explore filters</Button>
      </CardFooter>
      </Card>

      {/* Step 2 */}
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-5 flex items-center gap-3">
      <div className="w-9 h-9 rounded-xl bg-[var(--color-primary)]/15 flex items-center justify-center">
      <CalendarIcon className="w-5 h-5 text-[var(--color-primary)]" />
      </div>
      <p className="text-[var(--color-text)] font-semibold">Browse and book</p>
      <Badge className="ml-auto rounded-md bg-[var(--color-primary)]/15 text-[var(--color-primary)]">Step 2</Badge>
      </CardHeader>
      <CardBody className="px-5 pt-0 pb-5">
      <p className="text-[var(--color-text)]/80 text-sm">Compare vetted caregivers and choose the best fit for your family.</p>
      </CardBody>
      <CardFooter className="px-5 pb-5 pt-0">
      <Button size="sm" className="rounded-xl bg-[var(--color-primary)] text-white">Search daycares</Button>
      </CardFooter>
      </Card>

      {/* Step 3 */}
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-5 flex items-center gap-3">
      <div className="w-9 h-9 rounded-xl bg-[var(--color-primary)]/15 flex items-center justify-center">
      <CheckIcon className="w-5 h-5 text-[var(--color-primary)]" />
      </div>
      <p className="text-[var(--color-text)] font-semibold">Relax and enjoy</p>
      <Badge className="ml-auto rounded-md bg-[var(--color-primary)]/15 text-[var(--color-primary)]">Step 3</Badge>
      </CardHeader>
      <CardBody className="px-5 pt-0 pb-5">
      <p className="text-[var(--color-text)]/80 text-sm">Secure payments, updates, and ratings keep everything simple.</p>
      </CardBody>
      <CardFooter className="px-5 pb-5 pt-0">
      <Button size="sm" variant="bordered" className="rounded-xl border-[var(--color-border)] text-[var(--color-text)]">Learn more</Button>
      </CardFooter>
      </Card>
      </div>
      </section>
  <section className="w-full">
      <div className="flex items-end justify-between mb-6">
      <h2 className="text-2xl md:text-3xl font-bold text-[var(--color-text)]">Featured caregivers</h2>
      <a href="/daycares" className="text-sm text-[var(--color-primary)] hover:underline">Browse all</a>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {featured.map((p) => (
      <ProviderCard key={p.name} name={p.name} rating={p.rating} reviews={p.reviews} experience={p.experience} location={p.location} avatarUrl={p.avatarUrl} />
      ))}
      </div>
      </section>
  <section className="w-full">
      <h2 className="text-2xl md:text-3xl font-bold text-[var(--color-text)] text-center mb-8">Trust & safety</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl p-4">
      <CardHeader className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-xl bg-[var(--color-primary)]/15 flex items-center justify-center">
      <ShieldCheckIcon className="w-6 h-6 text-[var(--color-primary)]" />
      </div>
      <p className="text-[var(--color-text)] font-semibold">Vetted caregivers</p>
      </CardHeader>
      <CardBody className="pt-0">
      <p className="text-[var(--color-text)]/80 text-sm">Identity verification, background checks, and ongoing quality reviews keep families safe.</p>
      <div className="flex items-center gap-3 mt-4">
      <Badge className="rounded-md bg-[var(--color-accent)]/15 text-[var(--color-accent)]">ID verified</Badge>
      <Badge className="rounded-md bg-[var(--color-secondary)]/15 text-[var(--color-secondary)]">First aid</Badge>
      <Badge className="rounded-md bg-[var(--color-primary)]/15 text-[var(--color-primary)]">CPR</Badge>
      </div>
      </CardBody>
      </Card>

      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl p-4">
      <CardHeader className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-xl bg-[var(--color-primary)]/15 flex items-center justify-center">
      <StarIcon className="w-6 h-6 text-[var(--color-primary)]" />
      </div>
      <p className="text-[var(--color-text)] font-semibold">Verified reviews</p>
      </CardHeader>
      <CardBody className="pt-0">
      <div className="flex items-center -space-x-2 mb-3">
      <Avatar src="https://i.pravatar.cc/40?img=11" className="w-8 h-8 border-2 border-[var(--color-background)]" />
      <Avatar src="https://i.pravatar.cc/40?img=22" className="w-8 h-8 border-2 border-[var(--color-background)]" />
      <Avatar src="https://i.pravatar.cc/40?img=33" className="w-8 h-8 border-2 border-[var(--color-background)]" />
      <Avatar src="https://i.pravatar.cc/40?img=44" className="w-8 h-8 border-2 border-[var(--color-background)]" />
      </div>
      <p className="text-[var(--color-text)]/80 text-sm">Every review comes from a completed booking to ensure authenticity and reliability.</p>
      </CardBody>
      </Card>
      </div>
      </section>
  <section>
      <Card className="rounded-2xl border border-[var(--color-border)] overflow-hidden bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)]">
      <CardBody className="p-8 md:p-12 text-center">
      <h3 className="text-2xl md:text-3xl font-bold text-[var(--color-text)] mb-3">Ready to get started?</h3>
      <p className="text-[var(--color-text)]/90 text-sm md:text-base mb-6">Create an account or start browsing caregivers near you.</p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
      <Link to="/auth">
      <Button className="rounded-xl bg-[var(--color-background)] text-[var(--color-primary)] font-semibold px-6">Create account</Button>
      </Link>
      <Link to="/daycares">
      <Button variant="bordered" className="rounded-xl border-[var(--color-text)] text-[var(--color-text)] px-6">Browse daycares</Button>
      </Link>
      </div>
      </CardBody>
      </Card>
      </section>
      </div>
    </div>
  );
}
