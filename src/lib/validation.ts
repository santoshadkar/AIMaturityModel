import { z } from "zod";
import { ALL_QUESTION_KEYS } from "@/config/maturity-model";

export const answersSchema = z.object(
  Object.fromEntries(
    ALL_QUESTION_KEYS.map((key) => [key, z.coerce.number().min(1).max(5)])
  )
) as z.ZodObject<Record<(typeof ALL_QUESTION_KEYS)[number], z.ZodNumber>>;

export type AnswersFormValues = z.infer<typeof answersSchema>;
