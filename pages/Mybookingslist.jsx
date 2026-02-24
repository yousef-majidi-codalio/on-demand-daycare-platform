import BookingListItem from "../components/BookingListItem";
import { Pagination } from "@heroui/react";
import React, { useMemo, useState } from "react";

export default function Mybookingslist() {
    const list = useMemo(() => [
      { name: "Emma Johnson", date: "Apr 20", time: "1:00 PM - 5:00 PM", status: "Upcoming", canCancel: true },
      { name: "Carlos Ramirez", date: "Apr 25", time: "9:00 AM - 1:00 PM", status: "Upcoming", canCancel: true },
      { name: "Sofia Lee", date: "Mar 12", time: "1:00 PM - 5:00 PM", status: "Completed", canCancel: false }
    ], []);
    const [page, setPage] = useState(1);
    const perPage = 5;
    const pages = Math.max(1, Math.ceil(list.length / perPage));
    const paged = useMemo(() => list.slice((page - 1) * perPage, (page - 1) * perPage + perPage), [list, page]);
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 flex flex-col gap-8">
          <section className="w-full">
      <h1 className="text-2xl font-bold text-[var(--color-text)] mb-4">All bookings</h1>
      <div className="space-y-3">
      {paged.map((b, i) => (
      <BookingListItem key={i} title={`${b.name} • ${b.date}`} subtitle={b.time} status={b.status} onView={() => {}} onCancel={b.canCancel ? () => {} : undefined} />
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
