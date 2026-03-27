import { z } from 'zod';
import { OrderType } from './enums';

// ─── Auth ────────────────────────────────────────────

export const loginSchema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(8, 'La contraseña debe tener al menos 8 caracteres'),
});

export const registerSchema = loginSchema.extend({
  firstName: z.string().min(2, 'El nombre debe tener al menos 2 caracteres'),
  lastName: z.string().min(2, 'El apellido debe tener al menos 2 caracteres'),
});

// ─── Reservation ─────────────────────────────────────

export const createReservationSchema = z.object({
  customerName: z.string().min(2, 'El nombre es requerido'),
  customerEmail: z.string().email('Email inválido'),
  customerPhone: z.string().min(8, 'Teléfono inválido'),
  partySize: z
    .number()
    .int()
    .min(1, 'Mínimo 1 persona')
    .max(20, 'Máximo 20 personas'),
  reservationDate: z.string().min(1, 'La fecha es requerida'),
  reservationTime: z.string().min(1, 'La hora es requerida'),
  specialRequests: z.string().max(500).optional(),
});

// ─── Contact ─────────────────────────────────────────

export const createContactSchema = z.object({
  name: z.string().min(2, 'El nombre es requerido'),
  email: z.string().email('Email inválido'),
  phone: z.string().optional(),
  subject: z.string().max(200).optional(),
  message: z
    .string()
    .min(10, 'El mensaje debe tener al menos 10 caracteres')
    .max(2000, 'Máximo 2000 caracteres'),
});

// ─── Review ──────────────────────────────────────────

export const createReviewSchema = z.object({
  authorName: z.string().min(2, 'El nombre es requerido'),
  authorEmail: z.string().email('Email inválido').optional(),
  rating: z.number().int().min(1).max(5),
  title: z.string().max(200).optional(),
  body: z
    .string()
    .min(10, 'La reseña debe tener al menos 10 caracteres')
    .max(1000, 'Máximo 1000 caracteres'),
});

// ─── Order ───────────────────────────────────────────

export const createOrderItemSchema = z.object({
  menuItemId: z.string().min(1),
  quantity: z.number().int().min(1),
  notes: z.string().max(200).optional(),
});

export const createOrderSchema = z.object({
  customerName: z.string().min(2, 'El nombre es requerido'),
  customerEmail: z.string().email('Email inválido').optional(),
  customerPhone: z.string().min(8, 'Teléfono inválido'),
  type: z.nativeEnum(OrderType),
  notes: z.string().max(500).optional(),
  items: z.array(createOrderItemSchema).min(1, 'Debe agregar al menos un item'),
});

// ─── Inferred Types ──────────────────────────────────

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type CreateReservationInput = z.infer<typeof createReservationSchema>;
export type CreateContactInput = z.infer<typeof createContactSchema>;
export type CreateReviewInput = z.infer<typeof createReviewSchema>;
export type CreateOrderInput = z.infer<typeof createOrderSchema>;
export type CreateOrderItemInput = z.infer<typeof createOrderItemSchema>;
