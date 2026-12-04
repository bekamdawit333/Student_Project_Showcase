import { AppError } from "../../lib/errors.js";
import { hashPassword } from "../../lib/password.js";
import { prisma } from "../../lib/prisma.js";

// `data` must be the cleaned result of parseRegistration.
export async function registerUser(data) {
  const { password, ...profile } = data;
  const passwordHash = await hashPassword(password);

  try {
    return await prisma.user.create({
      data: { ...profile, passwordHash },
      // Only these are sent back. The hash never leaves (NFR-01).
      select: {
        id: true,
        fullName: true,
        email: true,
        role: true,
        department: true,
        yearOfStudy: true,
      },
    });
  } catch (error) {
    // P2002 means a unique value already exists. Here that is the email.
    if (error.code === "P2002") {
      throw new AppError(409, "EMAIL_TAKEN", "Email is already registered", "email");
    }
    throw error;
  }
}