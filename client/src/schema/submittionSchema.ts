import { z } from "zod";

export const submissionSchema = z.object({
  fullname: z
    .string()
    .min(3, "Full name must be at least 3 characters")
    .max(20, "Full name must be at least 20 characters"),
  githubUrl: z.string().url("Must be a valid GitHub URL"),

  groupCode: z.string().min(3, "Group code must be at least 3 characters"),
});

export type SubmissionInput = z.infer<typeof submissionSchema>;
