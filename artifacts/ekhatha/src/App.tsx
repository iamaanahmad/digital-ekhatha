import { useEffect, useRef } from "react";
import { ClerkProvider, SignIn, SignUp, Show, useClerk } from "@clerk/react";
import { shadcn } from "@clerk/themes";
import { Switch, Route, useLocation, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider, useQueryClient } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Layout } from "@/components/layout";
import { LanguageProvider } from "@/lib/i18n";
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

const clerkPubKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY as string;

const clerkProxyUrl = import.meta.env.VITE_CLERK_PROXY_URL;
const basePath = import.meta.env.BASE_URL.replace(/\/$/, "");

function stripBase(path: string): string {
  return basePath && path.startsWith(basePath)
    ? path.slice(basePath.length) || "/"
    : path;
}

if (!clerkPubKey) {
  throw new Error("Missing VITE_CLERK_PUBLISHABLE_KEY");
}

const clerkAppearance = {
  theme: shadcn,
  cssLayerName: "clerk",
  options: {
    logoPlacement: "inside" as const,
    logoLinkUrl: basePath || "/",
    logoImageUrl: `${window.location.origin}${basePath}/logo.svg`,
  },
  variables: {
    colorPrimary: "hsl(150, 40%, 25%)",
    colorForeground: "hsl(20, 20%, 20%)",
    colorMutedForeground: "hsl(20, 10%, 40%)",
    colorDanger: "hsl(14, 59%, 51%)",
    colorBackground: "hsl(40, 33%, 98%)",
    colorInput: "hsl(40, 20%, 93%)",
    colorInputForeground: "hsl(20, 20%, 20%)",
    colorNeutral: "hsl(40, 20%, 75%)",
    fontFamily: "'Plus Jakarta Sans', sans-serif",
    borderRadius: "0.5rem",
  },
  elements: {
    rootBox: "w-full flex justify-center",
    cardBox: "bg-[hsl(40,33%,98%)] rounded-2xl w-[440px] max-w-full overflow-hidden shadow-xl border border-[hsl(40,20%,85%)]",
    card: "!shadow-none !border-0 !bg-transparent !rounded-none",
    footer: "!shadow-none !border-0 !bg-transparent !rounded-none",
    headerTitle: "text-[hsl(20,20%,20%)] font-serif",
    headerSubtitle: "text-[hsl(20,10%,40%)]",
    socialButtonsBlockButtonText: "text-[hsl(20,20%,20%)] font-medium",
    formFieldLabel: "text-[hsl(20,20%,20%)] font-medium",
    footerActionLink: "text-[hsl(150,40%,25%)] font-semibold",
    footerActionText: "text-[hsl(20,10%,40%)]",
    dividerText: "text-[hsl(20,10%,40%)]",
    identityPreviewEditButton: "text-[hsl(150,40%,25%)]",
    formFieldSuccessText: "text-[hsl(150,40%,25%)]",
    alertText: "text-[hsl(20,20%,20%)]",
    logoBox: "mb-2",
    logoImage: "h-16 w-16",
    socialButtonsBlockButton: "border-[hsl(40,20%,85%)] bg-white hover:bg-[hsl(40,20%,95%)]",
    formButtonPrimary: "bg-[hsl(150,40%,25%)] hover:bg-[hsl(150,40%,20%)] text-[hsl(40,33%,98%)]",
    formFieldInput: "bg-[hsl(40,20%,93%)] border-[hsl(40,20%,85%)] text-[hsl(20,20%,20%)]",
    footerAction: "bg-[hsl(40,20%,95%)]",
    dividerLine: "bg-[hsl(40,20%,85%)]",
    alert: "border-[hsl(40,20%,85%)]",
    otpCodeFieldInput: "border-[hsl(40,20%,85%)] bg-[hsl(40,20%,93%)]",
    formFieldRow: "",
    main: "",
  },
};

function SignInPage() {
  return (
    <div className="flex min-h-[100dvh] items-center justify-center bg-background px-4 py-8">
      <SignIn routing="path" path={`${basePath}/sign-in`} signUpUrl={`${basePath}/sign-up`} />
    </div>
  );
}

function SignUpPage() {
  return (
    <div className="flex min-h-[100dvh] items-center justify-center bg-background px-4 py-8">
      <SignUp routing="path" path={`${basePath}/sign-up`} signInUrl={`${basePath}/sign-in`} />
    </div>
  );
}

function ClerkQueryClientCacheInvalidator() {
  const { addListener } = useClerk();
  const qc = useQueryClient();
  const prevUserIdRef = useRef<string | null | undefined>(undefined);

  useEffect(() => {
    const unsub = addListener(({ user }) => {
      const userId = user?.id ?? null;
      if (prevUserIdRef.current !== undefined && prevUserIdRef.current !== userId) {
        qc.clear();
      }
      prevUserIdRef.current = userId;
    });
    return unsub;
  }, [addListener, qc]);

  return null;
}

function AppRoutes() {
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
        <Route path="/admin">
          <Show when="signed-in">
            <Admin />
          </Show>
          <Show when="signed-out">
            <Admin />
          </Show>
        </Route>
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function ClerkProviderWithRoutes() {
  const [, setLocation] = useLocation();

  return (
    <ClerkProvider
      publishableKey={clerkPubKey!}
      proxyUrl={clerkProxyUrl}
      appearance={clerkAppearance}
      signInUrl={`${basePath}/sign-in`}
      signUpUrl={`${basePath}/sign-up`}
      routerPush={(to) => setLocation(stripBase(to))}
      routerReplace={(to) => setLocation(stripBase(to), { replace: true })}
    >
      <QueryClientProvider client={queryClient}>
        <LanguageProvider>
          <TooltipProvider>
            <ClerkQueryClientCacheInvalidator />
            <Switch>
              <Route path="/sign-in/*?" component={SignInPage} />
              <Route path="/sign-up/*?" component={SignUpPage} />
              <Route component={AppRoutes} />
            </Switch>
            <Toaster />
          </TooltipProvider>
        </LanguageProvider>
      </QueryClientProvider>
    </ClerkProvider>
  );
}

function App() {
  return (
    <WouterRouter base={basePath}>
      <ClerkProviderWithRoutes />
    </WouterRouter>
  );
}

export default App;
