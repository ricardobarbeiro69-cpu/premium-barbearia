import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import Home from "@/pages/Home";
import Verificar from "@/pages/Verificar";
import Agendar from "@/pages/Agendar";
import Admin from "@/pages/Admin";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { SupabaseProvider } from "./contexts/SupabaseContext";

/**
 * Premium Barbearia - Main Router
 * Design: Dark theme with navy, cyan, and gold accents
 */

function Router() {
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/adm"} component={Admin} />
      <Route path={"/verificar"} component={Verificar} />
      <Route path={"/agendar"} component={Agendar} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <SupabaseProvider>
        <ThemeProvider
          defaultTheme="dark"
        >
          <TooltipProvider>
            <Toaster />
            <Router />
          </TooltipProvider>
        </ThemeProvider>
      </SupabaseProvider>
    </ErrorBoundary>
  );
}

export default App;
