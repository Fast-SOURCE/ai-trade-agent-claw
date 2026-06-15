import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import BrainPage from "./pages/BrainPage";
import SitePage from "./pages/SitePage";
import SocialPage from "./pages/SocialPage";
import LeadsPage from "./pages/LeadsPage";
import CRMPage from "./pages/CRMPage";
import SettingsPage from "./pages/SettingsPage";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/brain" component={BrainPage} />
      <Route path="/site" component={SitePage} />
      <Route path="/social" component={SocialPage} />
      <Route path="/leads" component={LeadsPage} />
      <Route path="/crm" component={CRMPage} />
      <Route path="/settings" component={SettingsPage} />
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
