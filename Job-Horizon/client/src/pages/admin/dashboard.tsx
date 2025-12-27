import { useApplications, useUpdateApplicationStatus } from "@/hooks/use-applications";
import { useJobs, useDeleteJob } from "@/hooks/use-jobs";
import { useAuth } from "@/hooks/use-auth";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Trash2, ExternalLink, Check, X, Eye } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

export default function AdminDashboard() {
  const { user } = useAuth();
  const { data: jobs } = useJobs();
  const { data: applications } = useApplications();
  const deleteJob = useDeleteJob();
  const updateStatus = useUpdateApplicationStatus();

  // Filter jobs posted by this admin
  const myJobs = jobs?.filter(job => job.postedBy === user?.id) || [];
  
  // Applications for my jobs
  const myApplications = applications?.filter(app => 
    myJobs.some(job => job.id === app.jobId)
  ) || [];

  return (
    <div className="min-h-screen bg-muted/20 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-display font-bold">Admin Dashboard</h1>
            <p className="text-muted-foreground">Manage your job postings and applications</p>
          </div>
          <Link href="/admin/post-job">
            <Button className="shadow-lg shadow-primary/20">Post New Job</Button>
          </Link>
        </div>

        <Tabs defaultValue="applications" className="space-y-6">
          <TabsList className="bg-background border border-border p-1 h-12 rounded-xl">
            <TabsTrigger value="applications" className="rounded-lg h-10 px-6">Applications ({myApplications.length})</TabsTrigger>
            <TabsTrigger value="jobs" className="rounded-lg h-10 px-6">My Jobs ({myJobs.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="applications">
            <Card className="border-border shadow-sm">
              <CardHeader>
                <CardTitle>Recent Applications</CardTitle>
                <CardDescription>Review and manage candidates applying to your positions.</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Candidate</TableHead>
                      <TableHead>Role</TableHead>
                      <TableHead>Applied</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {myApplications.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={5} className="text-center h-32 text-muted-foreground">
                          No applications received yet.
                        </TableCell>
                      </TableRow>
                    ) : (
                      myApplications.map((app) => (
                        <TableRow key={app.id}>
                          <TableCell>
                            <div className="font-medium">{app.candidate.name}</div>
                            <div className="text-xs text-muted-foreground">{app.candidate.username}</div>
                          </TableCell>
                          <TableCell>{app.job.title}</TableCell>
                          <TableCell>{app.appliedAt ? formatDistanceToNow(new Date(app.appliedAt)) : 'N/A'} ago</TableCell>
                          <TableCell>
                            <Badge variant={
                              app.status === 'accepted' ? 'default' : 
                              app.status === 'rejected' ? 'destructive' : 
                              app.status === 'reviewed' ? 'outline' : 'secondary'
                            }>
                              {app.status}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              {app.resumeUrl && (
                                <a href={app.resumeUrl} target="_blank" rel="noopener noreferrer">
                                  <Button size="icon" variant="ghost" title="View Resume">
                                    <ExternalLink className="h-4 w-4" />
                                  </Button>
                                </a>
                              )}
                              {app.status === 'pending' && (
                                <>
                                  <Button 
                                    size="icon" 
                                    variant="outline" 
                                    className="text-green-600 hover:text-green-700 hover:bg-green-50"
                                    onClick={() => updateStatus.mutate({ id: app.id, status: 'accepted' })}
                                    title="Accept"
                                  >
                                    <Check className="h-4 w-4" />
                                  </Button>
                                  <Button 
                                    size="icon" 
                                    variant="outline" 
                                    className="text-red-600 hover:text-red-700 hover:bg-red-50"
                                    onClick={() => updateStatus.mutate({ id: app.id, status: 'rejected' })}
                                    title="Reject"
                                  >
                                    <X className="h-4 w-4" />
                                  </Button>
                                </>
                              )}
                            </div>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="jobs">
            <Card className="border-border shadow-sm">
              <CardHeader>
                <CardTitle>Active Job Postings</CardTitle>
                <CardDescription>Manage your current open positions.</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Title</TableHead>
                      <TableHead>Location</TableHead>
                      <TableHead>Posted</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {myJobs.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={5} className="text-center h-32 text-muted-foreground">
                          You haven't posted any jobs yet.
                        </TableCell>
                      </TableRow>
                    ) : (
                      myJobs.map((job) => (
                        <TableRow key={job.id}>
                          <TableCell className="font-medium">{job.title}</TableCell>
                          <TableCell>{job.location}</TableCell>
                          <TableCell>{job.createdAt ? new Date(job.createdAt).toLocaleDateString() : 'N/A'}</TableCell>
                          <TableCell>
                            <Badge variant={job.isActive ? "default" : "secondary"}>
                              {job.isActive ? "Active" : "Closed"}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            <Button 
                              variant="ghost" 
                              size="icon" 
                              className="text-destructive hover:text-destructive hover:bg-destructive/10"
                              onClick={() => {
                                if (confirm("Are you sure you want to delete this job posting?")) {
                                  deleteJob.mutate(job.id);
                                }
                              }}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
