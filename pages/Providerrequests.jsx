import { Badge, Button, Card, CardBody, CardHeader, Pagination } from "@heroui/react";
import React, { useMemo, useState } from "react";

export default function Providerrequests() {
  const data = useMemo(
    () => [
      { title: "Alex Morgan • Apr 20", time: "1:00 PM - 5:00 PM" },
      { title: "Jamie Lee • Apr 23", time: "9:00 AM - 1:00 PM" },
      { title: "Sam Patel • Apr 26", time: "5:00 PM - 9:00 PM" }
    ],
    []
  );

  const [page, setPage] = useState(1);
  const perPage = 5;
  const pages = Math.max(1, Math.ceil(data.length / perPage));
  const paged = useMemo(
    () => data.slice((page - 1) * perPage, (page - 1) * perPage + perPage),
    [data, page]
  );

  const accept = (i) => {
    console.log("accept", i);
  };

  const decline = (i) => {
    console.log("decline", i);
  };

  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 flex flex-col gap-8">
        <section className="w-full">
          <h1 className="text-2xl font-bold text-[var(--color-text)] mb-4">Booking requests</h1>
          <div className="space-y-3">
            {paged.map((r, i) => (
              <Card key={i} className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
                <CardBody className="p-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-[var(--color-text)] font-medium text-sm">{r.title}</p>
                    <p className="text-[var(--color-text)]/80 text-xs">{r.time}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className="rounded-md bg-[var(--color-primary)]/15 text-[var(--color-primary)]">New</Badge>
                    <Button size="sm" className="rounded-xl bg-[var(--color-secondary)] text-white" onPress={() => accept(i)}>Accept</Button>
                    <Button size="sm" variant="bordered" className="rounded-xl border-[var(--color-border)] text-[var(--color-text)]" onPress={() => decline(i)}>Decline</Button>
                  </div>
                </CardBody>
              </Card>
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
