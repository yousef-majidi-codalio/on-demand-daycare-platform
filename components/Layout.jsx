
        import React, { useEffect, useMemo, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Navbar, NavbarContent, NavbarItem, Input, Switch, Dropdown, DropdownTrigger, DropdownMenu, DropdownItem, Avatar, Badge, Button, Tooltip } from "@heroui/react";
import { Icon } from "@iconify/react";
import { HomeIcon, MapIcon, CalendarIcon, UserIcon, Cog6ToothIcon, BellIcon, MagnifyingGlassIcon } from "@heroicons/react/24/outline";
        export default function Layout({ children }) {
  const location = useLocation();
  const [isDark, setIsDark] = useState(true);
  const [search, setSearch] = useState("");

  const navItems = useMemo(() => [
  { to: "/", label: "Home", icon: HomeIcon },
  { to: "/daycares", label: "Daycares", icon: MapIcon },
  { to: "/my-bookings", label: "My bookings", icon: CalendarIcon },
  { to: "/profile", label: "Profile", icon: UserIcon },
  { to: "/provider", label: "Provider", icon: Cog6ToothIcon },
  { to: "/auth", label: "Auth", icon: UserIcon }
  ], []);

  useEffect(() => {
  document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
  }, [isDark]);

  const toggleTheme = () => {
  setIsDark((prev) => !prev);
  };

  const handleSearch = () => {
  // Placeholder handler for search submit
  console.log("Search:", search);
  };
        return (
            <div className="min-h-screen flex bg-[var(--color-background)]">
    {/* Sidebar */}
    <aside className="hidden md:flex md:w-64 lg:w-72 flex-col border-r border-[var(--color-border)] bg-[var(--color-surface)]/70 backdrop-blur-md">
    <div className="px-5 py-6 border-b border-[var(--color-border)]">
    <div className="flex items-center gap-3">
    <div className="w-9 h-9 rounded-xl bg-[var(--color-primary)]/15 flex items-center justify-center shadow-primary">
    <span className="text-sm font-bold text-[var(--color-primary)]">OD</span>
    </div>
    <h1 className="text-lg font-semibold text-[var(--color-text)]">On-Demand Daycare Platform</h1>
    </div>
    <p className="mt-2 text-xs text-[var(--color-text)]/80">Find trusted caregivers, instantly.</p>
    </div>

    <nav className="flex-1 px-3 py-4 space-y-1">
    {navItems.map((item) => (
    <NavLink key={item.to} to={item.to} activeClassName="bg-[var(--color-primary)]/15 text-[var(--color-primary)]" className="group flex items-center gap-3 rounded-xl px-3 py-2 transition-colors duration-200 hover:bg-[var(--color-primary)]/10 hover:text-[var(--color-primary)] text-[var(--color-text)]">
    <item.icon className="w-5 h-5 text-[var(--color-text)] group-hover:text-[var(--color-primary)]" />
    <span className="text-[var(--color-text)] group-hover:text-[var(--color-primary)] text-sm">{item.label}</span>
    {item.badge && (
    <Badge color="secondary" className="ml-auto rounded-lg text-[var(--color-text)]">{item.badge}</Badge>
    )}
    </NavLink>
    ))}

    <div className="mt-6 rounded-xl border border-[var(--color-border)] p-3 bg-[var(--color-background)]/60">
    <p className="text-[var(--color-text)] text-sm font-medium">Tip</p>
    <p className="text-[var(--color-text)]/80 text-xs mt-1">Use filters in Daycares to narrow your search quickly.</p>
    </div>
    </nav>
    </aside>

    {/* Main area */}
    <div className="flex-1 min-w-0 flex flex-col">
    {/* Header bar */}
    <Navbar maxWidth="xl" className="sticky top-0 z-40 bg-[var(--color-background)]/80 border-b border-[var(--color-border)] backdrop-blur-md rounded-none">
    <NavbarContent justify="start" className="gap-2">
    <div className="md:hidden">
    {/* Mobile menu could be added later */}
    </div>
    <NavbarItem className="hidden sm:flex">
    <div className="w-72">
    <Input
    aria-label="Search daycares"
    placeholder="Search caregivers, locations..."
    value={search}
    onValueChange={setSearch}
    classNames={{
    base: "w-full",
    inputWrapper: "input-focus-primary bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl",
    input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60"
    }}
    startContent={<MagnifyingGlassIcon className="w-4 h-4 text-[var(--color-text)]" />}
    onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
    />
    </div>
    </NavbarItem>
    </NavbarContent>
    <NavbarContent justify="end" className="items-center gap-2">
    <NavbarItem>
    <div className="flex items-center gap-2">
    <Switch
    isSelected={isDark}
    onValueChange={toggleTheme}
    size="sm"
    color="secondary"
    >
    <span className="text-[var(--color-text)] text-xs">{isDark ? 'Dark' : 'Light'}</span>
    </Switch>
    </div>
    </NavbarItem>
    <NavbarItem>
    <Dropdown>
    <DropdownTrigger>
    <Button variant="light" className="rounded-xl text-[var(--color-text)]">
    <div className="relative">
    <BellIcon className="w-5 h-5 text-[var(--color-text)]" />
    <span className="absolute -top-1 -right-1 inline-flex items-center justify-center text-[10px] leading-none rounded-md px-1.5 py-0.5 bg-[var(--color-accent)] text-white">3</span>
    </div>
    </Button>
    </DropdownTrigger>
    <DropdownMenu aria-label="Notifications" classNames={{ base: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl min-w-[260px]" }}>
    <DropdownItem key="n1" className="text-[var(--color-text)]">New booking request</DropdownItem>
    <DropdownItem key="n2" className="text-[var(--color-text)]">Message from Emma</DropdownItem>
    <DropdownItem key="n3" className="text-[var(--color-text)]">Payout processed</DropdownItem>
    </DropdownMenu>
    </Dropdown>
    </NavbarItem>
    <NavbarItem>
    <Dropdown>
    <DropdownTrigger>
    <Button variant="flat" className="rounded-xl bg-[var(--color-surface)] text-[var(--color-text)]">
    <div className="flex items-center gap-2">
    <Avatar name="JD" size="sm" className="w-7 h-7" />
    <Icon icon="lucide:chevron-down" className="text-[var(--color-text)]" width={16} />
    </div>
    </Button>
    </DropdownTrigger>
    <DropdownMenu aria-label="User menu" classNames={{ base: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl min-w-[200px]" }}>
    <DropdownItem key="profile" className="text-[var(--color-text)]">Profile</DropdownItem>
    <DropdownItem key="settings" className="text-[var(--color-text)]">Settings</DropdownItem>
    <DropdownItem key="logout" className="text-[var(--color-text)]" color="danger">Logout</DropdownItem>
    </DropdownMenu>
    </Dropdown>
    </NavbarItem>
    </NavbarContent>
    </Navbar>

    {/* Routed content */}
    <main className="flex-1 p-4 md:p-6 lg:p-8 bg-[var(--color-background)]">
    {children}
    </main>
    </div>
    </div>
        );
        }
