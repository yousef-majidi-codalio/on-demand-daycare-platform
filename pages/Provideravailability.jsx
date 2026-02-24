import { Badge, Button, Card, CardBody, CardHeader, Input, Pagination, Select, SelectItem, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow } from "@heroui/react";
import React, { useMemo, useState } from "react";

export default function Provideravailability() {
    const [date, setDate] = useState("");
    const [time, setTime] = useState("");
    const [slots, setSlots] = useState([
      { date: "Apr 20, 2026", time: "Morning" },
      { date: "Apr 21, 2026", time: "Afternoon" },
      { date: "Apr 22, 2026", time: "Evening" },
      { date: "Apr 25, 2026", time: "Morning" },
      { date: "Apr 26, 2026", time: "Afternoon" },
      { date: "Apr 27, 2026", time: "Evening" }
    ]);
    const add = () => { if (!date || !time) return; setSlots(prev => [...prev, { date, time }]); setDate(""); setTime(""); };
    const edit = (i) => { console.log("edit", i); };
    const remove = (i) => { setSlots(prev => prev.filter((_, idx) => idx !== i)); };
    const [page, setPage] = useState(1);
    const perPage = 5;
    const pages = Math.max(1, Math.ceil(slots.length / perPage));
    const paged = useMemo(() => slots.slice((page - 1) * perPage, (page - 1) * perPage + perPage), [slots, page]);
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 flex flex-col gap-8">
          <section className="w-full">
      <h1 className="text-2xl font-bold text-[var(--color-text)] mb-4">Manage availability</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Manager */}
      <Card className="lg:col-span-1 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-5">
      <p className="text-[var(--color-text)] font-semibold">Add slot</p>
      </CardHeader>
      <CardBody className="px-5 pt-0 pb-5 space-y-3">
      <Input label="Date" labelPlacement="outside-top" placeholder="YYYY-MM-DD" value={date} onValueChange={setDate} classNames={{ inputWrapper: "input-focus-primary bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl", label: "text-[var(--color-text)]", input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60" }} />
      <Select label="Time" labelPlacement="outside-top" selectedKeys={time ? [time] : []} onSelectionChange={(keys) => setTime(Array.from(keys)[0] || "")} classNames={{ trigger: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl h-12", popoverContent: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl", label: "text-[var(--color-text)]" }}>
      <SelectItem key="morning">Morning</SelectItem>
      <SelectItem key="afternoon">Afternoon</SelectItem>
      <SelectItem key="evening">Evening</SelectItem>
      </Select>
      <Button className="rounded-xl bg-[var(--color-primary)] text-white w-full" onPress={add}>Add slot</Button>
      </CardBody>
      </Card>

      {/* Slots list */}
      <Card className="lg:col-span-2 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-5 flex items-center justify-between">
      <p className="text-[var(--color-text)] font-semibold">Upcoming slots</p>
      <Badge className="rounded-md bg-[var(--color-primary)]/15 text-[var(--color-primary)]">{slots.length}</Badge>
      </CardHeader>
      <CardBody className="px-5 pt-0 pb-5">
      <Table aria-label="Slots table" className="bg-[var(--color-background)]/60 rounded-xl">
      <TableHeader>
      <TableColumn className="text-[var(--color-text)]">DATE</TableColumn>
      <TableColumn className="text-[var(--color-text)]">TIME</TableColumn>
      <TableColumn className="text-[var(--color-text)]">ACTIONS</TableColumn>
      </TableHeader>
      <TableBody>
      {paged.map((s, i) => (
      <TableRow key={i}>
      <TableCell className="text-[var(--color-text)]">{s.date}</TableCell>
      <TableCell className="text-[var(--color-text)]">{s.time}</TableCell>
      <TableCell className="text-[var(--color-text)]">
      <div className="flex items-center gap-2">
      <Button size="sm" variant="flat" className="rounded-xl bg-[var(--color-primary)]/15 text-[var(--color-primary)]" onPress={() => edit(i)}>Edit</Button>
      <Button size="sm" variant="bordered" className="rounded-xl border-[var(--color-border)] text-[var(--color-text)]" onPress={() => remove(i)}>Remove</Button>
      </div>
      </TableCell>
      </TableRow>
      ))}
      </TableBody>
      </Table>
      <div className="flex justify-center mt-4">
      <Pagination total={pages} page={page} onChange={setPage} className="text-[var(--color-text)]" />
      </div>
      </CardBody>
      </Card>
      </div>
      </section>
      </div>
    </div>
  );
}
