import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { AuthProvider, useAuth } from "@/hooks/use-auth";
import { Navbar } from "@/components/navbar";
import NotFound from "@/pages/not-found";

// Pages
import Home from "@/pages/home";
import AuthPage from "@/pages/auth";
import JobsList from "@/pages/jobs/list";
import JobDetail from "@/pages/jobs/detail";
import AdminDashboard from "@/pages/admin/dashboard";
import PostJob from "@/pages/admin/post-job";
import MyApplications from "@/pages/candidate/applications";

// Guard wrapper
function ProtectedRoute({ 
  component: Component, 
  requiredRole 
}: { 
  component: React.ComponentType, 
  requiredRole?: "admin" | "candidate" 
}) {
  const { user, isLoading } = useAuth();
  const [, setLocation] = useLocation();

  if (isLoading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  if (!user) {
    setLocation("/login");
    return null;
  }

  if (requiredRole && user.role !== requiredRole) {
    return <NotFound />;
  }

  return <Component />;
}

function Router() {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar />
      <main className="flex-1">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/login">
            <AuthPage mode="login" />
          </Route>
          <Route path="/register">
            <AuthPage mode="register" />
          </Route>
          <Route path="/jobs" component={JobsList} />
          <Route path="/jobs/:id" component={JobDetail} />
          
          {/* Protected Routes */}
          <Route path="/admin/dashboard">
            <ProtectedRoute component={AdminDashboard} requiredRole="admin" />
          </Route>
          <Route path="/admin/post-job">
            <ProtectedRoute component={PostJob} requiredRole="admin" />
          </Route>
          <Route path="/my-applications">
            <ProtectedRoute component={MyApplications} requiredRole="candidate" />
          </Route>
          
          <Route component={NotFound} />
        </Switch>
      </main>
      <footer className="py-8 bg-white border-t border-border mt-auto">
        <div className="max-w-7xl mx-auto px-4 text-center text-sm text-muted-foreground">
          © 2024 JobPortal. All rights reserved. Built with ❤️.
        </div>
      </footer>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <Toaster />
        <Router />
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
