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


// Adicione ao final do arquivo schemas.ts
export const cadastroSchema = z.object({
  nome: z.string().min(2, "Nome deve ter pelo menos 2 caracteres"),
  email: z.string().email("Email inválido"),
  telefone: z.string().min(10, "Telefone deve ter pelo menos 10 dígitos").optional(),
  senha: z.string().min(6, "Senha deve ter pelo menos 6 caracteres"),
  confirmarSenha: z.string()
}).refine(data => data.senha === data.confirmarSenha, {
  message: "Senhas não coincidem",
  path: ["confirmarSenha"]
});

export type CadastroForm = z.infer<typeof cadastroSchema>;