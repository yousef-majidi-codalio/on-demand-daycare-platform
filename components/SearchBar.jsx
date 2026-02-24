
        import React, { useState } from "react";
import { Input, Select, SelectItem, Button } from "@heroui/react";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
        export default function SearchBar({ onSearch }) {
  const [q, setQ] = useState("");
  const [exp, setExp] = useState("any");
  const [avail, setAvail] = useState("");
        return (
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
    <Input aria-label="Search" placeholder="Name, city, zip" value={q} onValueChange={setQ} classNames={{ inputWrapper: "input-focus-primary bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl", input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60" }} startContent={<MagnifyingGlassIcon className="w-4 h-4 text-[var(--color-text)]" />} />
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
    <Button className="rounded-xl bg-[var(--color-primary)] text-white" onPress={() => onSearch?.({ q, exp, avail })}>Search</Button>
    </div>
        );
        }
