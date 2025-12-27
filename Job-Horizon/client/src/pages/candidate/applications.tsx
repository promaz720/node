import { useApplications } from "@/hooks/use-applications";
import { useAuth } from "@/hooks/use-auth";
import { Link } from "wouter";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Building2, MapPin, Calendar, ExternalLink } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { motion } from "framer-motion";

export default function MyApplications() {
  const { user } = useAuth();
  const { data: applications, isLoading } = useApplications();

  // Filter only my applications (API should handle this, but for safety in mock)
  const myApps = applications?.filter(app => app.candidateId === user?.id) || [];

  return (
    <div className="min-h-screen bg-muted/20 pb-20">
      <div className="bg-white border-b border-border py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-display font-bold mb-2">My Applications</h1>
          <p className="text-muted-foreground">Track the status of your job applications</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        {isLoading ? (
           <div className="text-center py-10">Loading applications...</div>
        ) : myApps.length === 0 ? (
          <div className="text-center py-20 bg-card rounded-3xl border border-dashed border-border">
            <h3 className="text-xl font-bold mb-2">No applications yet</h3>
            <p className="text-muted-foreground mb-6">Start applying for your dream job today!</p>
            <Link href="/jobs">
              <Button>Browse Jobs</Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {myApps.map((app, idx) => (
              <motion.div
                key={app.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
              >
                <Card className="overflow-hidden border-border shadow-sm hover:shadow-md transition-all">
                  <div className="flex flex-col md:flex-row md:items-center justify-between p-6 gap-6">
                    <div className="flex gap-4">
                      <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                        <Building2 className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg">{app.job.title}</h3>
                        <div className="flex items-center gap-3 text-sm text-muted-foreground mt-1">
                          <span className="font-medium text-foreground">{app.job.company}</span>
                          <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> {app.job.location}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-2 min-w-[140px]">
                       <Badge variant={
                          app.status === 'accepted' ? 'default' : 
                          app.status === 'rejected' ? 'destructive' : 
                          app.status === 'reviewed' ? 'outline' : 'secondary'
                        } className="text-sm px-3 py-1 capitalize">
                          {app.status}
                        </Badge>
                       <div className="text-xs text-muted-foreground">
                         Applied {app.appliedAt ? formatDistanceToNow(new Date(app.appliedAt)) : ''} ago
                       </div>
                    </div>
                  </div>
                  
                  <div className="bg-muted/30 px-6 py-3 border-t border-border flex justify-between items-center text-sm">
                    <div className="text-muted-foreground truncate max-w-[300px]">
                      {app.coverLetter ? `Cover Letter: ${app.coverLetter.substring(0, 50)}...` : 'No cover letter'}
                    </div>
                    <Link href={`/jobs/${app.job.id}`}>
                      <Button variant="outline" size="sm" className="h-auto">
                        View Job Details <ExternalLink className="ml-1 h-3 w-3" />
                      </Button>
                    </Link>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
