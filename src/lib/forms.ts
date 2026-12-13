import { z } from "zod";

// One definition per form: used for validation on the server and labels in the admin dashboard.

const phone = z.string().trim().min(7, "Please enter a valid phone number").max(20, "Please enter a valid phone number").regex(/^[+\d][\d\s()-]+$/, "Please enter a valid phone number");
const email = z.string().trim().toLowerCase().email("Please enter a valid email address").max(120);
const name = z.string().trim().min(2, "Please enter a name").max(80);
const text = (max = 1500) => z.string().trim().max(max);
const required = (msg: string, max = 1500) => z.string().trim().min(2, msg).max(max);
const consent = z.literal("yes", { message: "Please tick this box to continue" });

export const schemas = {
  mentorship: z.object({
    firstName: name,
    age: z.enum(["13", "14", "15", "16", "17", "18"], { message: "Please choose your age" }),
    topic: required("Please choose a topic", 80),
    details: text(1000),
    format: z.enum(["Online", "In person", "Either"], { message: "Please choose an option" }),
    availability: text(200),
    teenPhone: z.union([phone, z.literal("")]),
    guardianName: name,
    guardianPhone: phone,
    guardianConsent: consent,
  }),
  volunteer: z.object({
    fullName: name,
    email,
    phone,
    location: required("Please tell us where you are", 100),
    areas: z.array(z.string().max(60)).min(1, "Please choose at least one area").max(10),
    availability: text(300),
    why: required("Please tell us a little about why", 1500),
    safeguardingConsent: consent,
  }),
  partner: z.object({
    organisation: required("Please enter your organisation", 120),
    orgType: z.enum(["Church", "School", "Business", "NGO / Foundation", "Individual", "Other"], { message: "Please choose an option" }),
    contactName: name,
    email,
    phone,
    interest: z.array(z.string().max(60)).min(1, "Please choose at least one option").max(10),
    message: text(2000),
  }),
  mentor: z.object({
    fullName: name,
    email,
    phone,
    location: required("Please tell us where you are", 100),
    role: required("Please tell us your current role or expertise", 150),
    experience: z.enum(["Less than 2 years", "2–5 years", "6–10 years", "10+ years"], { message: "Please choose an option" }),
    why: required("Please tell us why you want to mentor", 2000),
    audience: z.array(z.string().max(40)).min(1, "Please choose at least one").max(5),
    frequency: z.enum(["Monthly", "Bi-weekly", "Weekly"], { message: "Please choose an option" }),
    format: z.enum(["Virtual", "Physical", "Both"], { message: "Please choose an option" }),
    contactConsent: consent,
    valuesConsent: consent,
  }),
  join: z.object({
    fullName: name,
    ageRange: z.enum(["13–15", "16–18"], { message: "Please choose your age range" }),
    location: required("Please enter your city and country", 100),
    phone: z.union([phone, z.literal("")]),
    guardianName: name,
    guardianPhone: phone,
    interests: z.array(z.string().max(60)).min(1, "Please choose at least one").max(10),
    why: text(500),
    rulesConsent: consent,
    safeSpaceConsent: consent,
    guardianConsent: consent,
  }),
  story: z
    .object({
      name,
      role: z.enum(["Teen", "Parent / guardian", "Volunteer", "Mentor", "Partner / sponsor", "Other"], { message: "Please choose an option" }),
      location: text(100),
      email: z.union([email, z.literal("")]),
      phone: z.union([phone, z.literal("")]),
      story: z.string().trim().min(20, "Please share a little more (at least a sentence or two)").max(2000),
      showName: z.enum(["Full name", "First name only", "Anonymous"], { message: "Please choose how we should credit you" }),
      publishConsent: consent,
      guardianConsent: z.union([consent, z.literal("")]),
    })
    .superRefine((d, ctx) => {
      if (!d.email && !d.phone) ctx.addIssue({ code: "custom", path: ["email"], message: "Please give an email or phone so we can say thank you" });
      if (d.role === "Teen" && d.guardianConsent !== "yes")
        ctx.addIssue({ code: "custom", path: ["guardianConsent"], message: "Teens need a parent or guardian’s OK before we share a story" });
    }),
  contact: z.object({
    name,
    email,
    phone: z.union([phone, z.literal("")]),
    subject: required("Please add a subject", 120),
    message: required("Please write a message", 3000),
  }),
};

export type FormType = keyof typeof schemas;

export const formMeta: Record<FormType, { label: string; plural: string; notifySubject: (d: Record<string, unknown>) => string }> = {
  mentorship: { label: "Mentorship request", plural: "Mentorship requests", notifySubject: (d) => `New mentorship request — ${d.firstName}, ${d.age}` },
  volunteer: { label: "Volunteer application", plural: "Volunteers", notifySubject: (d) => `New volunteer — ${d.fullName}` },
  partner: { label: "Partnership enquiry", plural: "Partners", notifySubject: (d) => `New partnership enquiry — ${d.organisation}` },
  mentor: { label: "Mentor application", plural: "Mentor applications", notifySubject: (d) => `New mentor application — ${d.fullName}` },
  join: { label: "Teen registration", plural: "Teen registrations", notifySubject: (d) => `New teen registration — ${d.fullName}` },
  story: { label: "Shared story", plural: "Shared stories", notifySubject: (d) => `New story shared — ${d.name} (${d.role})` },
  contact: { label: "Contact message", plural: "Messages", notifySubject: (d) => `New message — ${d.subject}` },
};

export const fieldLabels: Record<string, string> = {
  firstName: "First name", age: "Age", topic: "Topic", details: "Details", format: "Format", availability: "Availability",
  teenPhone: "Teen's phone", guardianName: "Parent/guardian name", guardianPhone: "Parent/guardian phone",
  guardianConsent: "Guardian consent confirmed", fullName: "Full name", email: "Email", phone: "Phone", location: "Location",
  areas: "Areas of interest", why: "Why", safeguardingConsent: "Agreed to safeguarding", organisation: "Organisation",
  orgType: "Organisation type", contactName: "Contact name", interest: "Interested in", message: "Message",
  role: "Role / expertise", experience: "Experience", audience: "Would mentor", frequency: "Frequency",
  contactConsent: "Agreed to be contacted", valuesConsent: "Agreed to values", ageRange: "Age range", interests: "Interests",
  rulesConsent: "Agreed to community rules", safeSpaceConsent: "Understands safe space", subject: "Subject", name: "Name",
  story: "Story", showName: "Credit as", publishConsent: "Agreed to publication",
};

export const statuses = ["new", "in progress", "done"] as const;
export type Status = (typeof statuses)[number];

export type Submission = {
  id: string;
  type: FormType;
  createdAt: string;
  status: Status;
  notes?: string;
  data: Record<string, unknown>;
};

export type FormState = { ok: boolean; message?: string; errors?: Record<string, string>; values?: Record<string, unknown> };
