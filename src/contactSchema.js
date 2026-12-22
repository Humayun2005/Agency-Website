import { z } from 'zod'
import { services } from './data.js'

export const budgets = ['Under $500', '$500 - $1,000', '$1,000 - $2,500', '$2,500 +']

export const contactSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name.').max(80, 'Please use 80 characters or fewer.'),
  email: z.string().trim().min(1, 'Please enter your email address.').pipe(z.email('Enter a valid email, like name@example.com.')),
  phone: z.string().trim().refine(
    (v) => !v || (/^\+?[\d\s().-]+$/.test(v) && /^\d{7,15}$/.test(v.replace(/\D/g, ''))),
    'Enter a valid phone number, or leave this empty.',
  ),
  services: z.array(z.enum(services.map((s) => s.name))).min(1, 'Please choose at least one service.'),
  budget: z.union([z.literal(''), z.enum(budgets)]),
  message: z.string().trim().min(10, 'Tell us a little more, at least 10 characters.').max(1500, 'Please use 1,500 characters or fewer.'),
  consent: z.boolean(),
})
