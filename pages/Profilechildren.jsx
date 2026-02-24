import ChildProfileCard from "../components/ChildProfileCard";
import { Button } from "@heroui/react";
import React, { useMemo, useState } from "react";

export default function Profilechildren() {
    const [childrenData, setChildrenData] = useState([
      { name: "Avery", age: 2 },
      { name: "Mason", age: 5 }
    ]);
    const addChild = () => { console.log("add child"); };
    const editChild = (i) => { console.log("edit", i); };
    const removeChild = (i) => { setChildrenData((prev) => prev.filter((_, idx) => idx !== i)); };
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 flex flex-col gap-8">
          <section className="w-full">
      <div className="flex items-center justify-between mb-4">
      <h1 className="text-2xl font-bold text-[var(--color-text)]">Children profiles</h1>
      <Button className="rounded-xl bg-[var(--color-primary)] text-white" onPress={addChild}>Add child</Button>
      </div>
      <div className="space-y-3">
      {childrenData.map((c, i) => (
      <ChildProfileCard key={i} name={c.name} age={c.age} onEdit={() => editChild(i)} onRemove={() => removeChild(i)} />
      ))}
      </div>
      </section>
      </div>
    </div>
  );
}
