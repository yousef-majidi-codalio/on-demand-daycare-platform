import ProviderCard from "../components/ProviderCard";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { Avatar, Badge, Button, Card, CardBody, Checkbox, Input, Pagination, Select, SelectItem } from "@heroui/react";
import React, { useMemo, useState } from "react";

export default function Daycaressearch() {
    const [q, setQ] = useState("");
    const [exp, setExp] = useState("any");
    const [avail, setAvail] = useState("");
    const [rate, setRate] = useState("any");
    const [onlyTop, setOnlyTop] = useState(false);
    const [page, setPage] = useState(1);
    const providers = useMemo(() => [
      { name: "Emma Johnson", rating: 4.9, reviews: 128, experience: 6, location: "Seattle, WA", avatarUrl: "https://i.pravatar.cc/150?img=47" },
      { name: "Carlos Ramirez", rating: 4.8, reviews: 98, experience: 5, location: "Austin, TX", avatarUrl: "https://i.pravatar.cc/150?img=12" },
      { name: "Sofia Lee", rating: 5.0, reviews: 156, experience: 7, location: "Boston, MA", avatarUrl: "https://i.pravatar.cc/150?img=3" },
      { name: "Noah Patel", rating: 4.7, reviews: 76, experience: 4, location: "Denver, CO", avatarUrl: "https://i.pravatar.cc/150?img=21" },
      { name: "Ava Chen", rating: 4.9, reviews: 142, experience: 8, location: "San Jose, CA", avatarUrl: "https://i.pravatar.cc/150?img=5" },
      { name: "Liam O'Neill", rating: 4.6, reviews: 62, experience: 3, location: "Chicago, IL", avatarUrl: "https://i.pravatar.cc/150?img=15" }
    ], []);
    const filtered = useMemo(() => providers.filter(p => {
      const matchQ = q ? (p.name.toLowerCase().includes(q.toLowerCase()) || p.location.toLowerCase().includes(q.toLowerCase())) : true;
      const matchExp = exp === 'any' ? true : (exp === '2+' ? p.experience >= 2 : exp === '5+' ? p.experience >= 5 : p.experience >= 8);
      const matchTop = onlyTop ? p.rating >= 4.8 : true;
      return matchQ && matchExp && matchTop;
    }), [providers, q, exp, onlyTop]);
    const perPage = 9;
    const pages = Math.max(1, Math.ceil(filtered.length / perPage));
    const paged = useMemo(() => filtered.slice((page - 1) * perPage, (page - 1) * perPage + perPage), [filtered, page]);
    const applyFilters = () => {
      setPage(1);
    };
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 flex flex-col gap-8">
          <section className="w-full">
      {/* Advanced Filters */}
      <Card className="mb-6 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-4 md:p-6">
      <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
      <Input label="Search" labelPlacement="outside-top" placeholder="Name, city, zip" value={q} onValueChange={setQ} classNames={{ inputWrapper: "input-focus-primary bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl", label: "text-[var(--color-text)]", input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60" }} startContent={<MagnifyingGlassIcon className="w-4 h-4 text-[var(--color-text)]" />} className="md:col-span-2" />
      <Select label="Experience" labelPlacement="outside-top" selectedKeys={exp ? [exp] : []} onSelectionChange={(keys) => setExp(Array.from(keys)[0] || "")} classNames={{ trigger: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl h-12", popoverContent: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl", label: "text-[var(--color-text)]" }}>
      <SelectItem key="any">Any</SelectItem>
      <SelectItem key="2+">2+ years</SelectItem>
      <SelectItem key="5+">5+ years</SelectItem>
      <SelectItem key="8+">8+ years</SelectItem>
      </Select>
      <Select label="Availability" labelPlacement="outside-top" selectedKeys={avail ? [avail] : []} onSelectionChange={(keys) => setAvail(Array.from(keys)[0] || "")} classNames={{ trigger: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl h-12", popoverContent: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl", label: "text-[var(--color-text)]" }}>
      <SelectItem key="today">Today</SelectItem>
      <SelectItem key="this-week">This week</SelectItem>
      <SelectItem key="weekend">Weekend</SelectItem>
      </Select>
      <Select label="Rate" labelPlacement="outside-top" selectedKeys={rate ? [rate] : []} onSelectionChange={(keys) => setRate(Array.from(keys)[0] || "")} classNames={{ trigger: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl h-12", popoverContent: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl", label: "text-[var(--color-text)]" }}>
      <SelectItem key="any">Any</SelectItem>
      <SelectItem key="$">$</SelectItem>
      <SelectItem key="$$">$$</SelectItem>
      <SelectItem key="$$$">$$$</SelectItem>
      </Select>
      <div className="flex items-end gap-3">
      <Checkbox isSelected={onlyTop} onValueChange={setOnlyTop} classNames={{ label: "text-[var(--color-text)]" }}>Top rated</Checkbox>
      <Button onPress={applyFilters} className="rounded-xl bg-[var(--color-primary)] text-white w-full">Apply</Button>
      </div>
      </div>
      </CardBody>
      </Card>

      {/* Results */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {paged.map((p) => (
      <ProviderCard key={p.name} name={p.name} rating={p.rating} reviews={p.reviews} experience={p.experience} location={p.location} avatarUrl={p.avatarUrl} />
      ))}
      </div>
      <div className="flex justify-center mt-6">
      <Pagination total={pages} page={page} onChange={setPage} className="text-[var(--color-text)]" />
      </div>
      </section>
      </div>
    </div>
  );
}
