/**
 * Generics with promises
 */

async function fetchData<T>(url: string): Promise<T> {
  const response = await fetch(url);
  const data = await response.json();
  return data;
}

interface Todo {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

async function getTodo() {
  const todo = await fetchData<Todo>(
    "https://jsonplaceholder.typicode.com/todos/1"
  );
  console.log("Todo:", todo);
}

getTodo();
