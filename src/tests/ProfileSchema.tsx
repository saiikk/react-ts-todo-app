import { z } from "zod";

export const profileSchema = z.object({
  name: z
    .string()
    .min(2, "2文字以上で入力してください")
    .max(20, "20文字以内で入力してください"),

  description: z
    .string()
    .max(200, "200文字以内で入力してください")
    .optional(),

  age: z
    .number()
    .min(0, "0以上で入力してください")
    .max(120, "120以下で入力してください")
    .optional(),
});

export type Profile = z.infer<typeof profileSchema>;