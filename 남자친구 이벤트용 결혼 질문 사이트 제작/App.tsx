import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import ProposalPage from "./pages/ProposalPage";
import MainPage from "./pages/MainPage";
import AboutPage from "./pages/AboutPage";
import CalendarPage from "./pages/CalendarPage";
import GalleryPage from "./pages/GalleryPage";
import BucketListPage from "./pages/BucketListPage";
import NotFound from "./pages/NotFound";

function Router() {
  return (
    <Switch>
      <Route path="/" component={ProposalPage} />
      <Route path="/main" component={MainPage} />
      <Route path="/about" component={AboutPage} />
      <Route path="/calendar" component={CalendarPage} />
      <Route path="/gallery" component={GalleryPage} />
      <Route path="/bucket" component={BucketListPage} />
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
