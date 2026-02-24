import PaymentMethodCard from "../components/PaymentMethodCard";
import { Button, Card, CardBody, CardHeader, Pagination, Switch, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow } from "@heroui/react";
import React, { useMemo, useState } from "react";

export default function Profilepayments() {
  const [methods, setMethods] = useState([
    { brand: "Visa", last4: "4242", exp: "10/28", default: true },
    { brand: "Mastercard", last4: "4444", exp: "02/27", default: false }
  ]);

  const setDefault = (idx) => {
    setMethods((prev) => prev.map((m, i) => ({ ...m, default: i === idx })));
  };

  const remove = (idx) => {
    setMethods((prev) => prev.filter((_, i) => i !== idx));
  };

  const receipts = useMemo(
    () => [
      { date: "Apr 20, 2026", desc: "Emma Johnson • 4h care", amount: "$120.00" },
      { date: "Mar 12, 2026", desc: "Sofia Lee • 4h care", amount: "$120.00" },
      { date: "Feb 01, 2026", desc: "Carlos Ramirez • 3h care", amount: "$90.00" }
    ],
    []
  );

  const [page, setPage] = useState(1);
  const perPage = 5;
  const pages = Math.max(1, Math.ceil(receipts.length / perPage));
  const paged = useMemo(
    () => receipts.slice((page - 1) * perPage, (page - 1) * perPage + perPage),
    [receipts, page]
  );

  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 flex flex-col gap-8">
        <section className="w-full">
          <h1 className="text-2xl font-bold text-[var(--color-text)] mb-4">Payments & billing</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Payment methods */}
            <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
              <CardHeader className="p-5 flex items-center justify-between">
                <p className="text-[var(--color-text)] font-semibold">Payment methods</p>
                <Button className="rounded-xl bg-[var(--color-primary)] text-white" onPress={() => {}}>Add card</Button>
              </CardHeader>
              <CardBody className="px-5 pt-0 pb-5 space-y-3">
                {methods.map((m, i) => (
                  <PaymentMethodCard
                    key={i}
                    brand={m.brand}
                    last4={m.last4}
                    exp={m.exp}
                    isDefault={m.default}
                    onSetDefault={() => setDefault(i)}
                    onRemove={() => remove(i)}
                  />
                ))}
              </CardBody>
            </Card>

            {/* Billing history */}
            <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
              <CardHeader className="p-5">
                <p className="text-[var(--color-text)] font-semibold">Billing history</p>
              </CardHeader>
              <CardBody className="px-5 pt-0 pb-5">
                <Table aria-label="Billing history" className="bg-[var(--color-background)]/60 rounded-xl">
                  <TableHeader>
                    <TableColumn className="text-[var(--color-text)]">DATE</TableColumn>
                    <TableColumn className="text-[var(--color-text)]">DESCRIPTION</TableColumn>
                    <TableColumn className="text-[var(--color-text)]">AMOUNT</TableColumn>
                  </TableHeader>
                  <TableBody>
                    {paged.map((r, i) => (
                      <TableRow key={i}>
                        <TableCell className="text-[var(--color-text)]">{r.date}</TableCell>
                        <TableCell className="text-[var(--color-text)]">{r.desc}</TableCell>
                        <TableCell className="text-[var(--color-text)]">{r.amount}</TableCell>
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
