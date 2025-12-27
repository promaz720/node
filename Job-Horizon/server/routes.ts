import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, hashPassword } from "./auth";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  setupAuth(app);

  // Jobs
  app.get(api.jobs.list.path, async (req, res) => {
    const jobs = await storage.getJobs();
    res.json(jobs);
  });

  app.get(api.jobs.get.path, async (req, res) => {
    const job = await storage.getJob(Number(req.params.id));
    if (!job) return res.sendStatus(404);
    res.json(job);
  });

  app.post(api.jobs.create.path, async (req, res) => {
    if (!req.isAuthenticated() || req.user.role !== "admin") return res.sendStatus(401);
    const parsed = api.jobs.create.input.safeParse(req.body);
    if (!parsed.success) return res.status(400).json(parsed.error);
    
    const job = await storage.createJob({ ...parsed.data, postedBy: req.user.id });
    res.status(201).json(job);
  });

  app.patch(api.jobs.update.path, async (req, res) => {
    if (!req.isAuthenticated() || req.user.role !== "admin") return res.sendStatus(401);
    // Simple update - in real app check if user owns the job
    const job = await storage.updateJob(Number(req.params.id), req.body);
    res.json(job);
  });

  app.delete(api.jobs.delete.path, async (req, res) => {
    if (!req.isAuthenticated() || req.user.role !== "admin") return res.sendStatus(401);
    await storage.deleteJob(Number(req.params.id));
    res.sendStatus(204);
  });

  // Applications
  app.post(api.applications.apply.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    const parsed = api.applications.apply.input.safeParse(req.body);
    if (!parsed.success) return res.status(400).json(parsed.error);

    const application = await storage.createApplication({ ...parsed.data, candidateId: req.user.id });
    res.status(201).json(application);
  });

  app.get(api.applications.list.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    
    if (req.user.role === "admin") {
      // For demo, admin sees all applications? 
      // Or we can let them filter by jobId via query param (not implemented here yet)
      // Let's just return empty array for now or we need a proper admin query
      // Better: Admin should query by job. But for now let's just assume simple flow.
      // Wait, api definition didn't specify params. 
      // I'll leave this unimplemented or return empty for safety if logic is complex.
      // Actually, I implemented `getApplicationsByJobId`.
      // Let's assume the frontend calls this with a jobId query param? 
      // For this MVP, let's implement: if admin, return nothing (needs filtered view), if candidate, return theirs.
      return res.json([]); 
    } else {
      const apps = await storage.getApplicationsByCandidateId(req.user.id);
      res.json(apps);
    }
  });
  
  // Specific route for job applications (Admin view)
  app.get("/api/jobs/:id/applications", async (req, res) => {
      if (!req.isAuthenticated() || req.user.role !== "admin") return res.sendStatus(401);
      const apps = await storage.getApplicationsByJobId(Number(req.params.id));
      res.json(apps);
  });

  app.patch(api.applications.updateStatus.path, async (req, res) => {
    if (!req.isAuthenticated() || req.user.role !== "admin") return res.sendStatus(401);
    const app = await storage.updateApplicationStatus(Number(req.params.id), req.body.status);
    res.json(app);
  });

  // Seed data
  const existingJobs = await storage.getJobs();
  if (existingJobs.length === 0) {
    console.log("Seeding database...");
    const existingAdmin = await storage.getUserByUsername("admin");
    if (!existingAdmin) {
      // Create admin user only if it doesn't exist
      const hashedPassword = await hashPassword("password123");
      await storage.createUser({
          username: "admin",
          password: hashedPassword, 
          role: "admin",
          name: "System Admin",
          bio: "I am the admin"
      });
    }
  }

  return httpServer;
}
