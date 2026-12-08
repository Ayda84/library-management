export type Role = "user" | "admin";

export type Book = {
  id: string;
  title: string;
  author: string;
  category: string;
  isbn: string;
  coverUrl: string;       
  rating: number;          
  totalCopies: number; 
  availableCopies: number;
};

export type User = {
  id: string;
  name: string;
  role: Role;
};

export type Loan = {
  id: string;
  bookId: string;
  userId: string;
  borrowedAt: string;       
  dueAt: string;            
  returnedAt: string | null; 
};