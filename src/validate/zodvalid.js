import { z } from "zod"

export const loginSchema = z.object({

    username: z.string()
        .trim()
        .min(3, "Minimum 3 characters is required")
        .max(20, "Maximum 20 characters is required"),

    password : z.string()
        .min(8, "Minimum 8 charaters is required")
})


export const signupSchema = z.object({

  name: z.string({ required_error: "Name is required" })
    .trim()
    .min(3, "Minimum 3 characters is required")
    .max(20, "Maximum 20 characters is required"),

  email: z.string()
    .trim()
    .min(1, "Email is required")
    .email("Invalid email"),

  password: z.string()
    .min(8, "Minimum 8 characters is required")
    .regex(/[A-Z]/, "One uppercase letter required")
    .regex(/[a-z]/, "One lowercase letter required")
    .regex(/[0-9]/, "One number required"),

})



export const checkoutSchema = z.object({
  firstName: z.string().trim().min(1, "First name is required"),

  lastName: z.string().trim().min(1, "Last name is required"),

  email: z.string().trim().email("Invalid email address"),

  address: z.string().trim().min(8, "Minimum 8 characters required"),

  country: z.string().min(1, "Select country"),

  state: z.string().min(1, "Select state"),

  city: z.string().min(1, "Select city"),

  postalCode: z.string()
    .regex(/^\d{6}$/, "Enter a valid PIN code"),

  paymentMethod: z.enum(["cod", "upi"]),

  upiId: z.string().trim().optional()
}).superRefine((data, ctx) => {

  if (data.paymentMethod === "upi") {

    if (!data.upiId) {
      ctx.addIssue({
        code: "custom",
        path: ["upiId"],
        message: "UPI ID is required"
      });
    } else if (!/^[\w.-]+@[\w.-]+$/.test(data.upiId)) {
      ctx.addIssue({
        code: "custom",
        path: ["upiId"],
        message: "Enter a valid UPI ID"
      });
    }

  }

});
