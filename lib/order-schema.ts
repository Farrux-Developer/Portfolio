import { z } from 'zod';
import {
  BUDGET_BRACKETS,
  CURRENCIES,
  DESIGN_TIERS,
  INTEGRATIONS,
  PROJECT_TYPES,
  TIMELINES,
} from '@/config/pricing.config';

export const orderSubmissionSchema = z.object({
  projectType: z.enum(PROJECT_TYPES),
  designTier: z.enum(DESIGN_TIERS),
  timeline: z.enum(TIMELINES),
  integrations: z.array(z.enum(INTEGRATIONS)).max(INTEGRATIONS.length),
  budgetBracket: z.enum(BUDGET_BRACKETS),
  currency: z.enum(CURRENCIES),
  name: z
    .string()
    .trim()
    .min(2, 'validation.nameMin')
    .max(100, 'validation.nameMax'),
  contactChannel: z.enum(['telegram', 'email', 'phone']),
  contactValue: z
    .string()
    .trim()
    .min(3, 'validation.contactMin')
    .max(150, 'validation.contactMax'),
  email: z
    .string()
    .trim()
    .email('validation.emailInvalid')
    .max(160)
    .optional()
    .or(z.literal('')),
  company: z.string().trim().max(120).optional().or(z.literal('')),
  referenceCase: z.string().trim().max(80).optional().or(z.literal('')),
  notes: z
    .string()
    .trim()
    .min(10, 'validation.notesMin')
    .max(3000, 'validation.notesMax'),
  locale: z.enum(['en', 'ru', 'uz']),
  // Honeypot field — must stay empty for real users
  websiteUrl: z.string().max(200).optional().or(z.literal('')),
  // Cloudflare Turnstile token
  turnstileToken: z.string().max(2048).optional().or(z.literal('')),
});

export type OrderSubmissionInput = z.infer<typeof orderSubmissionSchema>;
