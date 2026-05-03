import { Navigation } from "@/components/navigation";

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative flex min-h-screen flex-col bg-background selection:bg-primary/20">
      <Navigation />
      <main className="flex-1 w-full max-w-5xl mx-auto px-4 md:px-6 pb-16">
        {children}
      </main>
    </div>
  );
}
