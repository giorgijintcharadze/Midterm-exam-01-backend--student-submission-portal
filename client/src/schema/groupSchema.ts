import { z } from "zod";

export const groupSchema = z.object({
  Groupname: z
    .string()
    .min(3, "Group name must be at least 3 characters")
    .max(30, "Group name too long"),

  code: z
    .string()
    .min(3, "Code must be at least 3 characters")
    .max(10, "Code too long"),
});

export type GroupInput = z.infer<typeof groupSchema>;
