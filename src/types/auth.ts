export type UserRole = "Admin" | "Sales";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}