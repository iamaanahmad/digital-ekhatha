import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, Home, Megaphone, Users, Phone, Calendar, Briefcase, Settings, User as UserIcon, LogOut } from "lucide-react";
import { Button } from "./ui/button";
import { Sheet, SheetContent, SheetTrigger } from "./ui/sheet";
import { ScrollArea } from "./ui/scroll-area";
import { useLang } from "@/lib/i18n";
import { useRole } from "@/lib/useRole";
import { useUser, useClerk, Show } from "@clerk/react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator } from "./ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";

export function Navigation() {
  const [location] = useLocation();
  const [open, setOpen] = useState(false);
  const { t, language, setLanguage } = useLang();
  const { isAdmin } = useRole();
  const { user } = useUser();
  const { signOut } = useClerk();
  const basePath = import.meta.env.BASE_URL.replace(/\/$/, "");

  useEffect(() => {
    setOpen(false);
  }, [location]);

  const NAV_ITEMS = [
    { href: "/", label: t.nav.dashboard, icon: Home },
    { href: "/announcements", label: t.nav.announcements, icon: Megaphone },
    { href: "/community", label: t.nav.community, icon: Users },
    { href: "/directory", label: t.nav.directory, icon: Phone },
    { href: "/emergency", label: t.nav.emergency, icon: Phone, className: "text-destructive font-semibold" },
    { href: "/events", label: t.nav.events, icon: Calendar },
    { href: "/jobs", label: t.nav.jobs, icon: Briefcase },
  ];

  if (isAdmin) {
    NAV_ITEMS.push({ href: "/admin", label: t.nav.admin, icon: Settings });
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center mx-auto px-4">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" className="mr-2 px-2 md:hidden">
              <Menu className="h-6 w-6" />
              <span className="sr-only">Toggle navigation menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="pr-0 flex flex-col h-full">
            <ScrollArea className="my-4 h-[calc(100vh-8rem)] pb-10 pl-6">
              <div className="flex flex-col space-y-3">
                <Link href="/" className="font-serif text-2xl font-bold text-primary mb-4 flex items-center gap-2">
                  <img src={basePath ? basePath + "/logo.svg" : "/logo.svg"} alt="Logo" className="w-8 h-8" />
                  Ekhatha
                </Link>
                {NAV_ITEMS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center py-2 text-lg transition-colors hover:text-primary ${
                      location === item.href ? "text-primary font-bold" : "text-muted-foreground"
                    } ${item.className || ""}`}
                  >
                    <item.icon className="mr-2 h-5 w-5" />
                    {item.label}
                  </Link>
                ))}
              </div>
            </ScrollArea>
            <div className="p-6 border-t mt-auto space-y-4 pr-6">
               <Select value={language} onValueChange={(v: any) => setLanguage(v)}>
                <SelectTrigger className="w-full h-12 text-lg">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">English</SelectItem>
                  <SelectItem value="hi">हिंदी</SelectItem>
                  <SelectItem value="ur">اردو</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </SheetContent>
        </Sheet>
        
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <img src={basePath ? basePath + "/logo.svg" : "/logo.svg"} alt="Logo" className="w-8 h-8" />
          <span className="font-serif text-2xl font-bold text-primary tracking-tight hidden sm:inline-block">Ekhatha</span>
        </Link>
        
        <nav className="flex flex-1 items-center justify-end space-x-4 md:justify-between">
          <div className="hidden md:flex items-center space-x-4 flex-1 justify-center">
            {NAV_ITEMS.map((item) => (
              <Link key={item.href} href={item.href} className={`text-sm font-medium transition-colors hover:text-primary ${location === item.href ? "text-primary font-semibold" : "text-muted-foreground"} ${item.className || ""}`}>
                {item.label}
              </Link>
            ))}
          </div>
          
          <div className="flex items-center space-x-2 md:space-x-4 shrink-0">
            <div className="hidden sm:block w-32">
              <Select value={language} onValueChange={(v: any) => setLanguage(v)}>
                <SelectTrigger className="h-9">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">English</SelectItem>
                  <SelectItem value="hi">हिंदी</SelectItem>
                  <SelectItem value="ur">اردو</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Show when="signed-in">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-9 w-9 rounded-full ml-2">
                    <Avatar className="h-9 w-9">
                      <AvatarImage src={user?.imageUrl} alt={user?.fullName || ""} />
                      <AvatarFallback>{user?.firstName?.[0]}{user?.lastName?.[0]}</AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end" forceMount>
                  <div className="flex items-center justify-start gap-2 p-2">
                    <div className="flex flex-col space-y-1 leading-none">
                      {user?.fullName && <p className="font-medium">{user.fullName}</p>}
                      {user?.primaryEmailAddress && (
                        <p className="w-[200px] truncate text-sm text-muted-foreground">
                          {user.primaryEmailAddress.emailAddress}
                        </p>
                      )}
                    </div>
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/my-account" className="w-full cursor-pointer flex items-center">
                      <UserIcon className="mr-2 h-4 w-4" />
                      <span>{t.nav.myAccount}</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => signOut()} className="cursor-pointer text-destructive focus:text-destructive">
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>{t.nav.signOut}</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </Show>
            <Show when="signed-out">
              <div className="flex items-center space-x-2">
                <Button variant="ghost" asChild className="hidden sm:flex">
                  <Link href={`${basePath}/sign-in`}>{t.nav.signIn}</Link>
                </Button>
                <Button asChild>
                  <Link href={`${basePath}/sign-up`}>{t.nav.signIn}</Link>
                </Button>
              </div>
            </Show>
          </div>
        </nav>
      </div>
    </header>
  );
}