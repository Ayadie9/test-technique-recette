import type { Category, Question } from "./types";

const BASE_URL = "/api";

async function handleResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    throw new Error(`Erreur API: ${res.status} ${res.statusText}`);
  }
  return res.json() as Promise<T>;
}

export function getCategories(): Promise<Category[]> {
  return fetch(`${BASE_URL}/categories`).then((res) => handleResponse<Category[]>(res));
}

export function createCategory(name: string, description: string): Promise<Category> {
  return fetch(`${BASE_URL}/categories`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, description }),
  }).then((res) => handleResponse<Category>(res));
}

export function addQuestion(
  categoryId: number,
  question: string,
  answer: string
): Promise<Question> {
  return fetch(`${BASE_URL}/categories/${categoryId}/questions`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ question, answer }),
  }).then((res) => handleResponse<Question>(res));
}

export function searchQuestions(query: string): Promise<Question[]> {
  return fetch(`${BASE_URL}/questions/search?q=${encodeURIComponent(query)}`).then((res) =>
    handleResponse<Question[]>(res)
  );
}