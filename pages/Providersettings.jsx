import { Button, Card, CardBody, CardHeader, Checkbox, Input, Switch } from "@heroui/react";
import React, { useState } from "react";

export default function Providersettings() {
    const [accepting, setAccepting] = useState(true);
    const [rate, setRate] = useState("30");
    const [messages, setMessages] = useState(true);
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 flex flex-col gap-8">
          <section className="w-full">
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-5">
      <h1 className="text-[var(--color-text)] font-semibold text-lg">Provider settings</h1>
      </CardHeader>
      <CardBody className="px-5 pt-0 pb-5 space-y-4">
      <Switch isSelected={accepting} onValueChange={setAccepting} color="secondary">
      <span className="text-[var(--color-text)] text-sm">Accepting new bookings</span>
      </Switch>
      <Input label="Hourly rate ($)" labelPlacement="outside-top" value={rate} onValueChange={setRate} classNames={{ inputWrapper: "input-focus-primary bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl", label: "text-[var(--color-text)]", input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60" }} />
      <Checkbox isSelected={messages} onValueChange={setMessages} classNames={{ label: "text-[var(--color-text)]" }}>Enable message notifications</Checkbox>
      <div className="pt-2">
      <Button className="rounded-xl bg-[var(--color-primary)] text-white">Save settings</Button>
      </div>
      </CardBody>
      </Card>
      </section>
      </div>
    </div>
  );
}
