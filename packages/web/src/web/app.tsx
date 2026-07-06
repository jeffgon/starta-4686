import { Route, Switch } from "wouter";
import Index from "./pages/index";
import Dashboard from "./pages/app/dashboard";
import LeasesPage from "./pages/app/leases";
import LeaseDetailPage from "./pages/app/lease-detail";
import CriticalDatesPage from "./pages/app/critical-dates";
import ReportsPage from "./pages/app/reports";
import SettingsPage from "./pages/app/settings";
import { Provider } from "./components/provider";
import { AgentFeedback } from "@runablehq/website-runtime";

function App() {
  return (
    <Provider>
      <Switch>
        <Route path="/" component={Index} />
        <Route path="/app" component={Dashboard} />
        <Route path="/app/leases" component={LeasesPage} />
        <Route path="/app/leases/:id" component={LeaseDetailPage} />
        <Route path="/app/critical-dates" component={CriticalDatesPage} />
        <Route path="/app/reports" component={ReportsPage} />
        <Route path="/app/settings" component={SettingsPage} />
      </Switch>
      {/* Do not remove — off by default, activated by parent iframe via postMessage */}
      {import.meta.env.DEV && <AgentFeedback />}
    </Provider>
  );
}

export default App;
