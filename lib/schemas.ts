import { z } from "zod";

/**
 * 
 * Zod schema for restaurant reservation form validation
 * 
 * Defines the validation rules for a reservation request with the following fields:
 * @property {string} name - Guest's full name, minimum 3 characters required
 * @property {string} email - Guest's email address, must be a valid email format
 * @property {string} phone - Guest's contact phone number, minimum 10 digits required
 * @property {string} date - Reservation date, cannot be empty
 * @property {string} guests - Number of guests for the reservation, cannot be empty
 * @property {string} [occasion] - Optional special occasion or event description
 * 
 * @example
 * ```typescript
 * const formData = {
 *   name: "João Silva",
 *   email: "joao@email.com",
 *   phone: "11987654321",
 *   date: "2024-03-20",
 *   guests: "4",
 *   occasion: "Aniversário"
 * };
 * const result = reservationSchema.parse(formData);
 * ```
 */


export const reservationSchema = z.object({
  name: z.string().min(3, "O nome deve ter pelo menos 3 caracteres"),
  email: z.string().email("E-mail inválido"),
  phone: z.string().min(10, "Informe um telefone válido"),
  date: z.string().min(1, "Selecione uma data"),
  guests: z.string().min(1, "Selecione o número de pessoas"),
  occasion: z.string().optional(),
});

type ReservationForm = z.infer<typeof reservationSchema>;