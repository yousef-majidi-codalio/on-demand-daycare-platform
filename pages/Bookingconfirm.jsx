import { ShieldCheckIcon } from "@heroicons/react/24/outline";
import { Badge, Button, Card, CardBody, CardHeader, Checkbox, Input, Tooltip } from "@heroui/react";
import React, { useState } from "react";

export default function Bookingconfirm() {
    const [name, setName] = useState("");
    const [card, setCard] = useState("");
    const [expiry, setExpiry] = useState("");
    const [cvc, setCvc] = useState("");
    const [save, setSave] = useState(true);
    const pay = () => {
      console.log("paying...");
    };
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 flex flex-col gap-8">
          <section className="w-full">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Summary */}
      <Card className="lg:col-span-1 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-5">
      <h3 className="text-[var(--color-text)] font-semibold text-lg">Booking summary</h3>
      </CardHeader>
      <CardBody className="px-5 pt-0 pb-5 text-sm">
      <div className="flex items-center justify-between py-2 border-b border-[var(--color-border)]">
      <span className="text-[var(--color-text)]/80">Caregiver</span>
      <span className="text-[var(--color-text)]">Emma Johnson</span>
      </div>
      <div className="flex items-center justify-between py-2 border-b border-[var(--color-border)]">
      <span className="text-[var(--color-text)]/80">Date</span>
      <span className="text-[var(--color-text)]">Apr 20, 2026</span>
      </div>
      <div className="flex items-center justify-between py-2 border-b border-[var(--color-border)]">
      <span className="text-[var(--color-text)]/80">Time</span>
      <span className="text-[var(--color-text)]">1:00 PM - 5:00 PM</span>
      </div>
      <div className="flex items-center justify-between py-3 font-semibold">
      <span className="text-[var(--color-text)]">Total</span>
      <span className="text-[var(--color-text)]">$120.00</span>
      </div>
      <Badge className="rounded-md bg-[var(--color-secondary)]/15 text-[var(--color-secondary)]">Free cancellation within 24h</Badge>
      </CardBody>
      </Card>

      {/* Payment form + Security */}
      <div className="lg:col-span-2 space-y-6">
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-5">
      <h3 className="text-[var(--color-text)] font-semibold text-lg">Payment details</h3>
      </CardHeader>
      <CardBody className="px-5 pt-0 pb-5 space-y-4">
      <Input label="Cardholder name" labelPlacement="outside-top" value={name} onValueChange={setName} classNames={{ inputWrapper: "input-focus-primary bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl", label: "text-[var(--color-text)]", input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60" }} />
      <Input label="Card number" labelPlacement="outside-top" value={card} onValueChange={setCard} classNames={{ inputWrapper: "input-focus-primary bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl", label: "text-[var(--color-text)]", input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60" }} />
      <div className="grid grid-cols-2 gap-4">
      <Input label="Expiry" labelPlacement="outside-top" placeholder="MM/YY" value={expiry} onValueChange={setExpiry} classNames={{ inputWrapper: "input-focus-primary bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl", label: "text-[var(--color-text)]", input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60" }} />
      <Input label="CVC" labelPlacement="outside-top" value={cvc} onValueChange={setCvc} classNames={{ inputWrapper: "input-focus-primary bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl", label: "text-[var(--color-text)]", input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60" }} />
      </div>
      <Checkbox isSelected={save} onValueChange={setSave} classNames={{ label: "text-[var(--color-text)]" }}>Save card for next time</Checkbox>
      <Button onPress={pay} className="rounded-xl bg-[var(--color-primary)] text-white">Pay $120.00</Button>
      </CardBody>
      </Card>

      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-5 flex items-start gap-3">
      <div className="w-10 h-10 rounded-xl bg-[var(--color-primary)]/15 flex items-center justify-center">
      <ShieldCheckIcon className="w-6 h-6 text-[var(--color-primary)]" />
      </div>
      <div>
      <p className="text-[var(--color-text)] font-semibold">Secure payments</p>
      <p className="text-[var(--color-text)]/80 text-sm">We use industry-standard encryption to protect your information.</p>
      </div>
      </CardBody>
      </Card>
      </div>
      </div>
      </section>
      </div>
    </div>
  );
}
