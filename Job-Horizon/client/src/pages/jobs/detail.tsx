import { useRoute, useLocation } from "wouter";
import { useJob } from "@/hooks/use-jobs";
import { useAuth } from "@/hooks/use-auth";
import { useApply } from "@/hooks/use-applications";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { MapPin, Building2, Calendar, DollarSign, ArrowLeft, CheckCircle2 } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { useState } from "react";

export default function JobDetail() {
  const [, params] = useRoute("/jobs/:id");
  const id = Number(params?.id);
  const { data: job, isLoading } = useJob(id);
  const { user } = useAuth();
  const applyMutation = useApply();
  const [, setLocation] = useLocation();
  const [dialogOpen, setDialogOpen] = useState(false);

  const [formData, setFormData] = useState({
    coverLetter: "",
    resumeUrl: ""
  });

  if (isLoading) return <div className="p-8 text-center">Loading...</div>;
  if (!job) return <div className="p-8 text-center">Job not found</div>;

  const handleApply = async () => {
    if (!user) {
      setLocation("/login");
      return;
    }

    try {
      await applyMutation.mutateAsync({
        jobId: job.id,
        candidateId: user.id,
        coverLetter: formData.coverLetter,
        resumeUrl: formData.resumeUrl
      });
      setDialogOpen(false);
    } catch (e) {
      // error handled in hook
    }
  };

  return (
    <div className="min-h-screen bg-muted/20 pb-20">
      <div className="bg-white border-b border-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Button variant="ghost" className="mb-6 pl-0 hover:pl-2 transition-all" onClick={() => window.history.back()}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Jobs
          </Button>

          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
            <div className="flex gap-6">
              <div className="h-20 w-20 rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100 flex items-center justify-center shrink-0">
                <Building2 className="h-10 w-10 text-primary" />
              </div>
              <div>
                <h1 className="text-3xl font-display font-bold mb-2">{job.title}</h1>
                <div className="flex flex-wrap items-center gap-4 text-muted-foreground">
                  <span className="font-medium text-foreground flex items-center gap-2">
                    {job.company}
                  </span>
                  <span className="hidden md:inline">•</span>
                  <span className="flex items-center gap-1"><MapPin className="h-4 w-4" /> {job.location}</span>
                  <span className="hidden md:inline">•</span>
                  <span className="flex items-center gap-1"><Calendar className="h-4 w-4" /> Posted {job.createdAt ? formatDistanceToNow(new Date(job.createdAt)) : ""} ago</span>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              {user?.role === "admin" && user.id === job.postedBy ? (
                 <Button variant="outline" onClick={() => setLocation(`/admin/jobs/${job.id}`)}>
                    Edit Job
                 </Button>
              ) : (
                <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                  <DialogTrigger asChild>
                    <Button size="lg" className="px-8 shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all">
                      Apply Now
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-lg">
                    <DialogHeader>
                      <DialogTitle>Apply for {job.title}</DialogTitle>
                      <DialogDescription>
                        Submit your application for this position at {job.company}.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                      <div className="space-y-2">
                        <Label htmlFor="resume">Resume URL (LinkedIn, Portfolio, etc)</Label>
                        <Input 
                          id="resume" 
                          placeholder="https://..." 
                          value={formData.resumeUrl}
                          onChange={(e) => setFormData({...formData, resumeUrl: e.target.value})}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="letter">Cover Letter</Label>
                        <Textarea 
                          id="letter" 
                          placeholder="Why are you a great fit for this role?" 
                          className="h-32"
                          value={formData.coverLetter}
                          onChange={(e) => setFormData({...formData, coverLetter: e.target.value})}
                        />
                      </div>
                    </div>
                    <div className="flex justify-end gap-3">
                      <Button variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
                      <Button onClick={handleApply} disabled={applyMutation.isPending}>
                        {applyMutation.isPending ? "Submitting..." : "Submit Application"}
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <section className="bg-card p-8 rounded-2xl border border-border shadow-sm">
              <h2 className="text-xl font-bold mb-4">Description</h2>
              <div className="prose prose-blue max-w-none text-muted-foreground whitespace-pre-wrap">
                {job.description}
              </div>
            </section>

            <section className="bg-card p-8 rounded-2xl border border-border shadow-sm">
              <h2 className="text-xl font-bold mb-4">Requirements</h2>
              <div className="prose prose-blue max-w-none text-muted-foreground whitespace-pre-wrap">
                {job.requirements}
              </div>
            </section>
          </div>

          <div className="space-y-6">
            <div className="bg-card p-6 rounded-2xl border border-border shadow-sm sticky top-24">
              <h3 className="font-bold text-lg mb-4">Job Overview</h3>
              <div className="space-y-4">
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Salary</div>
                  <div className="font-medium flex items-center gap-2">
                    <DollarSign className="h-4 w-4 text-green-600" />
                    {job.salary}
                  </div>
                </div>
                <Separator />
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Location</div>
                  <div className="font-medium flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-blue-500" />
                    {job.location}
                  </div>
                </div>
                <Separator />
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Job Type</div>
                  <div className="font-medium">Full-time</div>
                </div>
                <Separator />
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Date Posted</div>
                  <div className="font-medium">{job.createdAt ? new Date(job.createdAt).toLocaleDateString() : 'N/A'}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
