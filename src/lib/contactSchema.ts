import { z } from "zod";
import { SERVICE_VALUES } from "@/config/site";

// Israeli mobile (05X) or landline (02/03/04/08/09, 07X), optional +972 prefix.
const IL_PHONE = /^(?:\+?972|0)(?:5\d{8}|[23489]\d{7}|7\d{8})$/;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "נא להזין שם מלא"),
  phone: z
    .string()
    .trim()
    .transform((v) => v.replace(/[\s-]/g, ""))
    .refine((v) => IL_PHONE.test(v), "נא להזין מספר טלפון ישראלי תקין"),
  email: z
    .string()
    .trim()
    .optional()
    .refine((v) => !v || z.string().email().safeParse(v).success, "כתובת אימייל לא תקינה"),
  clientType: z.enum(["פרטי", "עסקי"]).default("פרטי"),
  service: z.enum(SERVICE_VALUES, { errorMap: () => ({ message: "נא לבחור סוג שירות" }) }),
  message: z.string().trim().max(2000, "הטקסט ארוך מדי").optional(),
  website: z.string().optional(), // honeypot
});

export type ContactInput = z.infer<typeof contactSchema>;

export const isSpam = (data: { website?: string }) => Boolean(data.website && data.website.trim() !== "");
