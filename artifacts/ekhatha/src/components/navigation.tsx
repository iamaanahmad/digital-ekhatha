import React, { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import {
  Menu, Home, Megaphone, Users, Phone, Calendar,
  Briefcase, Settings, LogOut, ChevronDown, MoreHorizontal,
} from "lucide-react";
import { Button } from "./ui/button";
import { Sheet, SheetContent, SheetTrigger } from "./ui/sheet";
import { ScrollArea } from "./ui/scroll-area";
import { useLang } from "@/lib/i18n";
import { useRole } from "@/lib/useRole";
import { useUser, useClerk, Show } from "@clerk/react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuTrigger, DropdownMenuSeparator,
} from "./ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";

export function Navigation() {
  const [location] = useLocation();
  const [open, setOpen] = useState(false);
  const { t, language, setLanguage } = useLang();
  const { isAdmin } = useRole();
  const { user } = useUser();
  const { signOut } = useClerk();
  const basePath = import.meta.env.BASE_URL.replace(/\/$/, "");

  useEffect(() => { setOpen(false); }, [location]);

  type NavItem = { href: string; label: string; icon: React.ElementType; className?: string };

  const PRIMARY_NAV: NavItem[] = [
    { href: "/", label: t.nav.dashboard, icon: Home },
    { href: "/announcements", label: t.nav.announcements, icon: Megaphone },
    { href: "/community", label: t.nav.community, icon: Users },
    { href: "/emergency", label: t.nav.emergency, icon: Phone, className: "text-destructive font-semibold" },
  ];

  const MORE_NAV: NavItem[] = [
    { href: "/directory", label: t.nav.directory, icon: Phone },
    { href: "/events", label: t.nav.events, icon: Calendar },
    { href: "/jobs", label: t.nav.jobs, icon: Briefcase },
    ...(isAdmin ? [{ href: "/admin", label: t.nav.admin, icon: Settings }] : []),
  ];

  const ALL_NAV = [...PRIMARY_NAV, ...MORE_NAV];

  const LANG_OPTIONS = [
    { value: "en", label: "EN" },
    { value: "hi", label: "हिंदी" },
    { value: "ur", label: "اردو" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center mx-auto px-3 sm:px-4 gap-2">

        {/* Mobile hamburger */}
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="md:hidden shrink-0">
              <Menu className="h-5 w-5" />
              <span className="sr-only">Menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-72 flex flex-col h-full p-0">
            <div className="p-5 border-b">
              <Link href="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
                <img src={basePath ? basePath + "/logo.svg" : "/logo.svg"} alt="Logo" className="w-8 h-8" />
                <span className="font-serif text-xl font-bold text-primary">Ekhatha</span>
              </Link>
            </div>
            <ScrollArea className="flex-1 px-3 py-4">
              <div className="flex flex-col gap-1">
                {ALL_NAV.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-3 px-3 py-3 rounded-xl text-base transition-colors ${
                      location === item.href
                        ? "bg-primary/10 text-primary font-bold"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    } ${item.className || ""}`}
                  >
                    <item.icon className="h-5 w-5 shrink-0" />
                    {item.label}
                  </Link>
                ))}
              </div>
            </ScrollArea>
            <div className="p-4 border-t space-y-3">
              <Select value={language} onValueChange={(v: "en" | "hi" | "ur") => setLanguage(v)}>
                <SelectTrigger className="w-full h-10">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">English</SelectItem>
                  <SelectItem value="hi">हिंदी</SelectItem>
                  <SelectItem value="ur">اردو</SelectItem>
                </SelectContent>
              </Select>
              <Show when="signed-out">
                <Button className="w-full" asChild>
                  <Link href={`${basePath}/sign-in`}>{t.nav.signIn}</Link>
                </Button>
              </Show>
              <Show when="signed-in">
                <Button variant="outline" className="w-full text-destructive" onClick={() => signOut()}>
                  <LogOut className="mr-2 h-4 w-4" />
                  {t.nav.signOut}
                </Button>
              </Show>
            </div>
          </SheetContent>
        </Sheet>

        {/* Logo */}
        <Link href="/" className="flex items-center gap-1.5 shrink-0 mr-1">
          <img src={basePath ? basePath + "/logo.svg" : "/logo.svg"} alt="Logo" className="w-7 h-7" />
          <span className="font-serif text-lg font-bold text-primary hidden sm:inline">Ekhatha</span>
        </Link>

        {/* Desktop primary nav */}
        <nav className="hidden md:flex items-center gap-0.5 flex-1">
          {PRIMARY_NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                location === item.href
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              } ${item.className || ""}`}
            >
              {item.label}
            </Link>
          ))}

          {/* "More" dropdown for overflow items */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="px-3 text-muted-foreground gap-1 text-sm font-medium">
                <MoreHorizontal className="h-4 w-4" />
                <ChevronDown className="h-3 w-3" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-44">
              {MORE_NAV.map((item) => (
                <DropdownMenuItem key={item.href} asChild>
                  <Link href={item.href} className="flex items-center gap-2 cursor-pointer">
                    <item.icon className="h-4 w-4" />
                    {item.label}
                  </Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </nav>

        {/* Right: Language + Auth */}
        <div className="flex items-center gap-1.5 ml-auto shrink-0">
          {/* Language switcher */}
          <div className="hidden sm:block">
            <Select value={language} onValueChange={(v: "en" | "hi" | "ur") => setLanguage(v)}>
              <SelectTrigger className="h-8 w-24 text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {LANG_OPTIONS.map((o) => (
                  <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Signed-in: avatar dropdown */}
          <Show when="signed-in">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full h-8 w-8">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={user?.imageUrl} alt={user?.fullName || ""} />
                    <AvatarFallback className="text-xs bg-primary/10 text-primary font-bold">
                      {user?.firstName?.[0]}{user?.lastName?.[0]}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-52">
                <div className="px-3 py-2">
                  {user?.fullName && <p className="font-semibold text-sm">{user.fullName}</p>}
                  {user?.primaryEmailAddress && (
                    <p className="text-xs text-muted-foreground truncate">{user.primaryEmailAddress.emailAddress}</p>
                  )}
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={() => signOut()}
                  className="cursor-pointer text-destructive focus:text-destructive"
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  {t.nav.signOut}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </Show>

          {/* Signed-out: single Sign In button */}
          <Show when="signed-out">
            <Button size="sm" asChild className="h-8 px-3 text-sm">
              <Link href={`${basePath}/sign-in`}>{t.nav.signIn}</Link>
            </Button>
          </Show>
        </div>
      </div>
    </header>
  );
}
