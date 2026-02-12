"use server";

import { revalidatePath } from "next/cache";

const API_URL =
  process.env.API_URL || "https://69075108b1879c890ed966ea.mockapi.io/api/myproduct";

export interface Todo {
  id: string;
  title?: string;
  name?: string;
  note?: string;
  createdAt?: string;
  updatedAt?: string;
}

export const getTodos = async (): Promise<Todo[]> => {
  try {
    const res = await fetch(API_URL, { cache: "no-store" });
    if (!res.ok) return [];
    return await res.json();
  } catch (error) {
    console.error("Error fetching todos:", error);
    return [];
  }
};

export const addTodo = async (formData: FormData) => {
  const title = formData.get("title") as string;
  const note = formData.get("note") as string;

  if (!title) return;

  try {
    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title,
        name: title,
        note,
        createdAt: new Date().toISOString(),
      }),
    });
    revalidatePath("/about");
  } catch (error) {
    console.error("Error adding todo:", error);
  }
};

export const deleteTodo = async (id: string) => {
  try {
    await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });
    revalidatePath("/about");
  } catch (error) {
    console.error("Error deleting todo:", error);
  }
};

export const updateTodo = async (id: string, title: string, note: string) => {
  try {
    await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title,
        name: title,
        note,
        updatedAt: new Date().toISOString(),
      }),
    });
    revalidatePath("/about");
  } catch (error) {
    console.error("Error updating todo:", error);
  }
};
