
import * as z from 'zod';

export const adminSchema = z.object({
  id: z.string().min(1, "ID is required."),
  password: z.string().min(6, "Password must be at least 6 characters."),
});

export const counselorSchema = z.object({
  id: z.string().min(1, "ID is required."),
  password: z.string().min(6, "Password must be at least 6 characters."),
});

export const studentSchema = z.object({
  email: z.string().email("Invalid email address."),
  password: z.string().min(6, "Password must be at least 6 characters."),
});


// Default users that will exist for everyone.
export const defaultAdmins: z.infer<typeof adminSchema>[] = [{ id: 'Admin', password: 'admin' }];
export const defaultCounselors: z.infer<typeof counselorSchema>[] = [{ id: 'DrCarter', password: 'password123' }];
export const defaultStudents: z.infer<typeof studentSchema>[] = [{ email: 'student@example.com', password: 'password123' }];

    