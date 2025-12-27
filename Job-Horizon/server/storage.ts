import { users, jobs, applications, type User, type InsertUser, type Job, type InsertJob, type Application, type InsertApplication } from "@shared/schema";
import session from "express-session";
import { db } from "./db";
import { eq } from "drizzle-orm";
import connectPg from "connect-pg-simple";
import { pool } from "./db";

const PostgresSessionStore = connectPg(session);

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  getJobs(): Promise<Job[]>;
  getJob(id: number): Promise<Job | undefined>;
  createJob(job: InsertJob): Promise<Job>;
  updateJob(id: number, job: Partial<InsertJob>): Promise<Job>;
  deleteJob(id: number): Promise<void>;

  createApplication(application: InsertApplication): Promise<Application>;
  getApplicationsByJobId(jobId: number): Promise<(Application & { candidate: User })[]>;
  getApplicationsByCandidateId(candidateId: number): Promise<(Application & { job: Job })[]>;
  updateApplicationStatus(id: number, status: string): Promise<Application>;

  sessionStore: session.Store;
}

export class DatabaseStorage implements IStorage {
  sessionStore: session.Store;

  constructor() {
    this.sessionStore = new PostgresSessionStore({
      pool,
      createTableIfMissing: true,
    });
  }

  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async getJobs(): Promise<Job[]> {
    return await db.select().from(jobs).where(eq(jobs.isActive, true));
  }

  async getJob(id: number): Promise<Job | undefined> {
    const [job] = await db.select().from(jobs).where(eq(jobs.id, id));
    return job;
  }

  async createJob(insertJob: InsertJob): Promise<Job> {
    const [job] = await db.insert(jobs).values(insertJob).returning();
    return job;
  }

  async updateJob(id: number, update: Partial<InsertJob>): Promise<Job> {
    const [job] = await db.update(jobs).set(update).where(eq(jobs.id, id)).returning();
    return job;
  }

  async deleteJob(id: number): Promise<void> {
    await db.delete(jobs).where(eq(jobs.id, id));
  }

  async createApplication(insertApplication: InsertApplication): Promise<Application> {
    const [application] = await db.insert(applications).values(insertApplication).returning();
    return application;
  }

  async getApplicationsByJobId(jobId: number): Promise<(Application & { candidate: User })[]> {
    const results = await db.select({
      application: applications,
      candidate: users,
    })
    .from(applications)
    .innerJoin(users, eq(applications.candidateId, users.id))
    .where(eq(applications.jobId, jobId));

    return results.map(r => ({ ...r.application, candidate: r.candidate }));
  }

  async getApplicationsByCandidateId(candidateId: number): Promise<(Application & { job: Job })[]> {
    const results = await db.select({
      application: applications,
      job: jobs,
    })
    .from(applications)
    .innerJoin(jobs, eq(applications.jobId, jobs.id))
    .where(eq(applications.candidateId, candidateId));

    return results.map(r => ({ ...r.application, job: r.job }));
  }

  async updateApplicationStatus(id: number, status: "pending" | "reviewed" | "accepted" | "rejected"): Promise<Application> {
    const [application] = await db.update(applications).set({ status }).where(eq(applications.id, id)).returning();
    return application;
  }
}

export const storage = new DatabaseStorage();
