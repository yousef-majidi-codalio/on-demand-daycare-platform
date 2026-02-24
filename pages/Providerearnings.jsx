import { Badge, Card, CardBody, CardHeader, Pagination, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow } from "@heroui/react";
import React, { useMemo, useState } from "react";

export default function Providerearnings() {
    const data = useMemo(() => [
      { date: "Apr 01, 2026", amount: "$420.00", status: "Paid" },
      { date: "Apr 10, 2026", amount: "$320.00", status: "Paid" },
      { date: "Apr 18, 2026", amount: "$500.00", status: "Pending" }
    ], []);
    const [page, setPage] = useState(1);
    const perPage = 5;
    const pages = Math.max(1, Math.ceil(data.length / perPage));
    const paged = useMemo(() => data.slice((page - 1) * perPage, (page - 1) * perPage + perPage), [data, page]);
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 flex flex-col gap-8">
          <section className="w-full">
      <h1 className="text-2xl font-bold text-[var(--color-text)] mb-4">Earnings</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <Card className="md:col-span-1 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-5">
      <p className="text-[var(--color-text)] font-semibold">This month</p>
      </CardHeader>
      <CardBody className="px-5 pt-0 pb-5">
      <p className="text-[var(--color-text)] text-2xl font-bold">$1,240</p>
      <p className="text-[var(--color-text)]/80 text-sm">+12% vs last month</p>
      <Badge className="mt-3 rounded-md bg-[var(--color-secondary)]/15 text-[var(--color-secondary)]">3 payouts</Badge>
      </CardBody>
      </Card>

      <Card className="md:col-span-2 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-5">
      <p className="text-[var(--color-text)] font-semibold">Payouts</p>
      </CardHeader>
      <CardBody className="px-5 pt-0 pb-5">
      <Table aria-label="Payouts" className="bg-[var(--color-background)]/60 rounded-xl">
      <TableHeader>
      <TableColumn className="text-[var(--color-text)]">DATE</TableColumn>
      <TableColumn className="text-[var(--color-text)]">AMOUNT</TableColumn>
      <TableColumn className="text-[var(--color-text)]">STATUS</TableColumn>
      </TableHeader>
      <TableBody>
      {paged.map((p, i) => (
      <TableRow key={i}>
      <TableCell className="text-[var(--color-text)]">{p.date}</TableCell>
      <TableCell className="text-[var(--color-text)]">{p.amount}</TableCell>
      <TableCell className="text-[var(--color-text)]">{p.status}</TableCell>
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
