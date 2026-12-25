import * as z from "zod";

export const habitSchema = z.object({
  name: z.string().trim().nonempty(),
});
