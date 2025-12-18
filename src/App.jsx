import React from "react";
import { useState } from "react";

const App = () => {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");

  const addTodo = () => {
    if (input.trim()) {
      setTodos([...todos, { id: Date.now(), text: input, completed: false }]);
      setInput("");
    }
  };

  return (
    <div className="flex min-h-screen  items-center justify-center bg-linear-to-r from-gray-700 to-black">
      <div className="rounded-lg bg-white p-16 shadow-lg">
        <h1 className="mb-6 text-center text-3xl font-bold text-gray-900">
          React Todo List <span className="rounded bg-sky-400">✔️</span>{" "}
        </h1>
        <div className="mb-4 flex">

          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            type="text"
            placeholder="Add a new todos"
            className="flex grow rounded-l-lg border px-3 py-2 focus:ring-2 focus:ring-blue-300 focus:outline-none"
          />

          <button
            onClick={addTodo}
            className="cursor-pointer rounded-r-lg bg-blue-500 px-4 py-2 text-white hover:bg-blue-600"
          >
            Add
          </button>


        </div>

        
        <ul className="space-y-2">
          {todos.map((todo) => (
            <li
              key={todo.id}
              className="flex items-center rounded-lg border border-gray-200 bg-slate-100 p-3"
            >
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() =>
                  setTodos(
                    todos.map((t) =>
                      t.id === todo.id ? { ...t, completed: !t.completed } : t,
                    ),
                  )
                }
                className="mr-2 h-5 w-5 text-blue-600"
              />
              <span
                className={`flex grow ${todo.completed ? "text-gray-500 line-through" : "text-gray-800"}`}
              >
                {todo.text}
              </span>

              <button
                onClick={() => setTodos(todos.filter((t) => t.id !== todo.id))}
                className="ml-2 rounded border-none bg-red-500 p-2 text-white hover:bg-red-600"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default App;
