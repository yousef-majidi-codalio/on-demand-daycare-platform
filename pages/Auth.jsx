import { Button, Card, CardBody, Checkbox, Input, Tab, Tabs } from "@heroui/react";
import React, { useState } from "react";

export default function Auth() {
    const [tab, setTab] = useState("signin");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [name, setName] = useState("");
    const [remember, setRemember] = useState(true);
    const handleSignIn = () => {
      console.log("sign in", { email });
    };
    const handleSignUp = () => {
      console.log("sign up", { name, email });
    };
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 flex flex-col gap-10">
          <section className="w-full">
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-6 md:p-8">
      <h1 className="text-2xl font-bold text-[var(--color-text)] mb-6 text-center">Sign in or create account</h1>
      <Tabs
      selectedKey={tab}
      onSelectionChange={setTab}
      classNames={{
      tabList: "bg-[var(--color-background)]/60 rounded-xl p-1 border border-[var(--color-border)] mb-6",
      cursor: "bg-[var(--color-primary)] rounded-lg",
      tab: "rounded-lg text-[var(--color-text)]",
      tabContent: "group-data-[selected=true]:text-[var(--color-text)]"
      }}
      >
      <Tab key="signin" title="Sign in">
      <div className="grid grid-cols-1 gap-4 mt-4">
      <Input label="Email" labelPlacement="outside-top" value={email} onValueChange={setEmail} classNames={{ inputWrapper: "input-focus-primary bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl", label: "text-[var(--color-text)]", input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60" }} />
      <Input label="Password" labelPlacement="outside-top" type="password" value={password} onValueChange={setPassword} classNames={{ inputWrapper: "input-focus-primary bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl", label: "text-[var(--color-text)]", input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60" }} />
      <div className="flex items-center justify-between mt-1">
      <Checkbox isSelected={remember} onValueChange={setRemember} classNames={{ label: "text-[var(--color-text)]" }}>Remember me</Checkbox>
      <a href="#" className="text-[var(--color-primary)] text-sm">Forgot password?</a>
      </div>
      <Button onPress={handleSignIn} className="mt-2 rounded-xl bg-[var(--color-primary)] text-white">Sign in</Button>
      </div>
      </Tab>
      <Tab key="signup" title="Create account">
      <div className="grid grid-cols-1 gap-4 mt-4">
      <Input label="Full name" labelPlacement="outside-top" value={name} onValueChange={setName} classNames={{ inputWrapper: "input-focus-primary bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl", label: "text-[var(--color-text)]", input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60" }} />
      <Input label="Email" labelPlacement="outside-top" value={email} onValueChange={setEmail} classNames={{ inputWrapper: "input-focus-primary bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl", label: "text-[var(--color-text)]", input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60" }} />
      <Input label="Password" labelPlacement="outside-top" type="password" value={password} onValueChange={setPassword} classNames={{ inputWrapper: "input-focus-primary bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl", label: "text-[var(--color-text)]", input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60" }} />
      <Button onPress={handleSignUp} className="mt-2 rounded-xl bg-[var(--color-primary)] text-white">Create account</Button>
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
