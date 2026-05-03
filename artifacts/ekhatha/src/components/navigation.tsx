import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, Home, Megaphone, Users, Phone, Calendar, Briefcase, Settings } from "lucide-react";
import { Button } from "./ui/button";
import { Sheet, SheetContent, SheetTrigger } from "./ui/sheet";
import { ScrollArea } from "./ui/scroll-area";

const NAV_ITEMS = [
  { href: "/", label: "Dashboard", icon: Home },
  { href: "/announcements", label: "Announcements", icon: Megaphone },
  { href: "/community", label: "Community Posts", icon: Users },
  { href: "/directory", label: "Directory", icon: Phone },
  { href: "/emergency", label: "Emergency", icon: Phone, className: "text-destructive font-semibold" },
  { href: "/events", label: "Events", icon: Calendar },
  { href: "/jobs", label: "Jobs & Education", icon: Briefcase },
  { href: "/admin", label: "Admin Panel", icon: Settings },
];

export function Navigation() {
  const [location] = useLocation();
  const [open, setOpen] = useState(false);

  // Close sheet on navigation
  useEffect(() => {
    setOpen(false);
  }, [location]);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center mx-auto px-4">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" className="mr-2 px-2 md:hidden" data-testid="button-mobile-menu">
              <Menu className="h-6 w-6" />
              <span className="sr-only">Toggle navigation menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="pr-0">
            <MobileNav />
          </SheetContent>
        </Sheet>
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <span className="font-serif text-2xl font-bold text-primary tracking-tight">Ekhatha</span>
        </Link>
        <nav className="flex flex-1 items-center justify-end space-x-2 md:justify-end">
          <div className="hidden md:flex items-center space-x-4">
            {NAV_ITEMS.map((item) => (
              <Link key={item.href} href={item.href} className={`text-sm font-medium transition-colors hover:text-primary ${location === item.href ? "text-primary font-semibold" : "text-muted-foreground"} ${item.className || ""}`}>
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
}

function MobileNav() {
  const [location] = useLocation();
  return (
    <ScrollArea className="my-4 h-[calc(100vh-8rem)] pb-10 pl-6">
      <div className="flex flex-col space-y-3">
        <Link href="/" className="font-serif text-2xl font-bold text-primary mb-4">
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
  );
}
