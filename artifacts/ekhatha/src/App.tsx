import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Layout } from "@/components/layout";
import NotFound from "@/pages/not-found";

import Dashboard from "@/pages/dashboard";
import Announcements from "@/pages/announcements";
import Community from "@/pages/community";
import Directory from "@/pages/directory";
import Emergency from "@/pages/emergency";
import Events from "@/pages/events";
import Jobs from "@/pages/jobs";
import Admin from "@/pages/admin";

const queryClient = new QueryClient();

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Dashboard} />
        <Route path="/announcements" component={Announcements} />
        <Route path="/community" component={Community} />
        <Route path="/directory" component={Directory} />
        <Route path="/emergency" component={Emergency} />
        <Route path="/events" component={Events} />
        <Route path="/jobs" component={Jobs} />
        <Route path="/admin" component={Admin} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
