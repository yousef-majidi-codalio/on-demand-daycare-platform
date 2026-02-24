import { Button, Card, CardBody, CardHeader, Checkbox, Input, Select, SelectItem } from "@heroui/react";
import React, { useState } from "react";

export default function Profileedit() {
    const [name, setName] = useState("Alex Morgan");
    const [email, setEmail] = useState("alex@example.com");
    const [phone, setPhone] = useState("");
    const [role, setRole] = useState("parent");
    const [newsletter, setNewsletter] = useState(true);
    const save = () => { console.log("saved", { name, email, phone, role, newsletter }); };
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 flex flex-col gap-8">
          <section className="w-full">
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-5">
      <h1 className="text-[var(--color-text)] font-semibold text-lg">Edit profile</h1>
      </CardHeader>
      <CardBody className="px-5 pt-0 pb-5 grid grid-cols-1 md:grid-cols-2 gap-4">
      <Input label="Full name" labelPlacement="outside-top" value={name} onValueChange={setName} classNames={{ inputWrapper: "input-focus-primary bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl", label: "text-[var(--color-text)]", input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60" }} />
      <Input label="Email" labelPlacement="outside-top" value={email} onValueChange={setEmail} classNames={{ inputWrapper: "input-focus-primary bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl", label: "text-[var(--color-text)]", input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60" }} />
      <Input label="Phone" labelPlacement="outside-top" value={phone} onValueChange={setPhone} classNames={{ inputWrapper: "input-focus-primary bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl", label: "text-[var(--color-text)]", input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60" }} />
      <Select label="Role" labelPlacement="outside-top" selectedKeys={role ? [role] : []} onSelectionChange={(keys) => setRole(Array.from(keys)[0] || "")} classNames={{ trigger: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl h-12", popoverContent: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl", label: "text-[var(--color-text)]" }}>
      <SelectItem key="parent">Parent</SelectItem>
      <SelectItem key="provider">Provider</SelectItem>
      </Select>
      <div className="md:col-span-2 flex items-center justify-between mt-2">
      <Checkbox isSelected={newsletter} onValueChange={setNewsletter} classNames={{ label: "text-[var(--color-text)]" }}>Subscribe to newsletter</Checkbox>
      <Button onPress={save} className="rounded-xl bg-[var(--color-primary)] text-white">Save changes</Button>
      </div>
      </CardBody>
      </Card>
      </section>
      </div>
    </div>
  );
}
