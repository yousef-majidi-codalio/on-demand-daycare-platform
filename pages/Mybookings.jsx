import { Badge, Card, CardBody, Tab, Tabs } from "@heroui/react";
import React, { useMemo, useState } from "react";

export default function Mybookings() {
  const [tab, setTab] = useState("upcoming");
  const upcoming = useMemo(
    () => [
      { title: "Emma Johnson • Apr 20", time: "1:00 PM - 5:00 PM" },
      { title: "Carlos Ramirez • Apr 25", time: "9:00 AM - 1:00 PM" }
    ],
    []
  );
  const past = useMemo(
    () => [
      { title: "Sofia Lee • Mar 12", time: "1:00 PM - 5:00 PM" }
    ],
    []
  );

  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 flex flex-col gap-8">
        <section className="w-full">
          <h1 className="text-2xl font-bold text-[var(--color-text)] mb-4">My bookings</h1>
          <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
            <CardBody className="p-4 md:p-6">
              <Tabs
                selectedKey={tab}
                onSelectionChange={setTab}
                classNames={{
                  tabList:
                    "bg-[var(--color-background)]/60 rounded-xl p-1 border border-[var(--color-border)]",
                  cursor: "bg-[var(--color-primary)] rounded-lg",
                  tab: "rounded-lg text-[var(--color-text)]",
                  tabContent:
                    "group-data-[selected=true]:text-[var(--color-text)]"
                }}
              >
                <Tab
                  key="upcoming"
                  title={
                    <div className="flex items-center gap-2">
                      <span className="text-[var(--color-text)]">Upcoming</span>
                      <Badge className="rounded-md bg-[var(--color-primary)]/15 text-[var(--color-primary)]">{upcoming.length}</Badge>
                    </div>
                  }
                >
                  <div className="mt-4 space-y-3">
                    {upcoming.map((b, i) => (
                      <div
                        key={i}
                        className="rounded-xl border border-[var(--color-border)] p-4 flex items-center justify-between bg-[var(--color-background)]/60"
                      >
                        <span className="text-[var(--color-text)] text-sm">{b.title}</span>
                        <span className="text-[var(--color-text)]/80 text-sm">{b.time}</span>
                      </div>
                    ))}
                  </div>
                </Tab>
                <Tab
                  key="past"
                  title={
                    <div className="flex items-center gap-2">
                      <span className="text-[var(--color-text)]">Past</span>
                      <Badge className="rounded-md bg-[var(--color-primary)]/15 text-[var(--color-primary)]">{past.length}</Badge>
                    </div>
                  }
                >
                  <div className="mt-4 space-y-3">
                    {past.map((b, i) => (
                      <div
                        key={i}
                        className="rounded-xl border border-[var(--color-border)] p-4 flex items-center justify-between bg-[var(--color-background)]/60"
                      >
                        <span className="text-[var(--color-text)] text-sm">{b.title}</span>
                        <span className="text-[var(--color-text)]/80 text-sm">{b.time}</span>
                      </div>
                    ))}
                  </div>
                </Tab>
              </Tabs>
            </CardBody>
          </Card>
        </section>
      </div>
    </div>
  );
}
