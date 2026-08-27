import { z } from "zod";

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ACCEPTED_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];

export const applicationSchema = z.object({
  full_name: z.string().min(2, "Full name is required"),
  email: z.string().email("Valid email is required"),
  phone: z.string().min(10, "Valid phone number is required"),
  date_of_birth: z.string().min(1, "Date of birth is required"),
  gender: z.string().min(1, "Please select gender"),
  education: z.string().min(1, "Education level is required"),
  college_name: z.string().min(2, "College name is required"),
  course: z.string().min(2, "Course is required"),
  graduation_year: z.string().min(4, "Graduation year is required"),
  destination: z.string().min(1, "Please select a destination"),
  program: z.string().min(1, "Please select a program"),
  passport_status: z.string().min(1, "Please select passport status"),
  duration: z.string().min(1, "Please select duration"),
  message: z.string().optional(),
  consent: z.literal(true, {
    errorMap: () => ({ message: "You must agree to be contacted" }),
  }),
});

export type ApplicationFormData = z.infer<typeof applicationSchema>;

export function validateResumeFile(file: File | null): string | null {
  if (!file) return "Resume is required";
  if (file.size > MAX_FILE_SIZE) return "File must be under 5MB";
  if (!ACCEPTED_TYPES.includes(file.type))
    return "Only PDF, DOC, or DOCX files are allowed";
  return null;
}

export const contactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email is required"),
  phone: z.string().min(10, "Valid phone number is required"),
  subject: z.string().min(2, "Subject is required"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export type ContactFormData = z.infer<typeof contactSchema>;

export const collegeEnquirySchema = z.object({
  college_name: z.string().min(2, "College name is required"),
  contact_person: z.string().min(2, "Contact person is required"),
  email: z.string().email("Valid email is required"),
  phone: z.string().min(10, "Valid phone number is required"),
  city: z.string().min(2, "City is required"),
  student_count: z.string().min(1, "Please select student count"),
  message: z.string().optional(),
  consent: z.literal(true, {
    errorMap: () => ({ message: "You must agree to be contacted" }),
  }),
});

export type CollegeEnquiryFormData = z.infer<typeof collegeEnquirySchema>;

const phoneRegex = /^[\d\s+\-()]{10,}$/;

export const heroEnquirySchema = z.object({
  full_name: z.string().min(2, "Full name is required"),
  email: z.string().email("Valid email is required"),
  phone: z
    .string()
    .min(10, "Valid phone number is required")
    .regex(phoneRegex, "Enter a valid phone number"),
  country: z.string().min(1, "Please select a country"),
  program: z.string().min(1, "Please select a program"),
  message: z.string().optional(),
});

export type HeroEnquiryFormData = z.infer<typeof heroEnquirySchema>;
