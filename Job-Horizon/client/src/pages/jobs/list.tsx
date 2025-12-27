import { useState } from "react";
import { Link } from "wouter";
import { useJobs } from "@/hooks/use-jobs";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Search, MapPin, Building2, Calendar, Briefcase, DollarSign } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { motion } from "framer-motion";

export default function JobsList() {
  const { data: jobs, isLoading } = useJobs();
  const [search, setSearch] = useState("");

  const filteredJobs = jobs?.filter(job => 
    job.title.toLowerCase().includes(search.toLowerCase()) || 
    job.company.toLowerCase().includes(search.toLowerCase()) ||
    job.location.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-muted/20 pb-20">
      <div className="bg-white border-b border-border py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-display font-bold mb-6">Browse Jobs</h1>
          <div className="relative max-w-2xl">
            <Search className="absolute left-3 top-3.5 h-5 w-5 text-muted-foreground" />
            <Input 
              placeholder="Search by title, company, or location..." 
              className="pl-10 h-12 text-base rounded-xl border-border shadow-sm focus:ring-primary/20"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        {isLoading ? (
          <div className="grid gap-6">
            {[1, 2, 3].map((n) => (
              <div key={n} className="h-48 bg-card rounded-2xl animate-pulse border border-border/50" />
            ))}
          </div>
        ) : filteredJobs?.length === 0 ? (
          <div className="text-center py-20 bg-card rounded-3xl border border-dashed border-border">
            <Briefcase className="mx-auto h-12 w-12 text-muted-foreground/50 mb-4" />
            <h3 className="text-xl font-bold mb-2">No jobs found</h3>
            <p className="text-muted-foreground">Try adjusting your search terms</p>
          </div>
        ) : (
          <div className="grid gap-6">
            {filteredJobs?.map((job, idx) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
              >
                <Link href={`/jobs/${job.id}`}>
                  <Card className="hover:shadow-lg hover:border-primary/50 transition-all duration-300 cursor-pointer group rounded-2xl overflow-hidden border-border/50">
                    <CardHeader className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-4">
                      <div className="flex gap-4">
                        <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100 flex items-center justify-center shrink-0">
                          <Building2 className="h-7 w-7 text-primary" />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold group-hover:text-primary transition-colors">{job.title}</h3>
                          <div className="flex items-center gap-2 text-muted-foreground mt-1">
                            <span className="font-medium text-foreground">{job.company}</span>
                            <span>•</span>
                            <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> {job.location}</span>
                          </div>
                        </div>
                      </div>
                      <Badge variant={job.isActive ? "default" : "secondary"} className="w-fit">
                        {job.isActive ? "Active Hiring" : "Closed"}
                      </Badge>
                    </CardHeader>
                    <CardContent className="pb-4">
                      <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1.5 bg-muted/50 px-3 py-1.5 rounded-lg border border-border/50">
                          <DollarSign className="h-4 w-4" />
                          {job.salary}
                        </div>
                        <div className="flex items-center gap-1.5 bg-muted/50 px-3 py-1.5 rounded-lg border border-border/50">
                          <Calendar className="h-4 w-4" />
                          Posted {job.createdAt ? formatDistanceToNow(new Date(job.createdAt)) : "recently"} ago
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
