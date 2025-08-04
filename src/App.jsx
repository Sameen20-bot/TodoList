import React, { useState } from "react";
import TodoForm from "./components/TodoForm";
import "./App.css";
import TodoList from "./components/TodoList";

const App = () => {
  const [todo, setTodo] = useState([]);

  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text: text,
      completed: false,
    };
    setTodo([newTodo, ...todo]);
  };

  const toggleComplete = (id) => {
    setTodo(
      todo.map((todos) =>
        todos.id === id ? { ...todos, completed: !todos.completed } : todos
      )
    );
  };

  return (
    <div className="todo-app">
      <div className="todo-text">
        <div className="align-layer">
          <div className="shadow-medium">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="35"
              height="35"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="lucide lucide-square-check-big w-8 h-8 text-primary-foreground"
              data-lov-id="src/components/TodoHeader.tsx:8:10"
              data-lov-name="CheckSquare"
              data-component-path="src/components/TodoHeader.tsx"
              data-component-line="8"
              data-component-file="TodoHeader.tsx"
              data-component-name="CheckSquare"
              data-component-content="%7B%22className%22%3A%22w-8%20h-8%20text-primary-foreground%22%7D"
            >
              <path d="M21 10.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h12.5"></path>
              <path d="m9 11 3 3L22 4"></path>
            </svg>
          </div>
          <h1 id="todo-head">TodoList</h1>
        </div>
        <h3 id="todo-small">Stay organized and get things done</h3>
      </div>
      <div className="todo-functionality">
        <TodoForm add={addTodo} todo={todo} toggleComplete={toggleComplete} />
        <TodoList toggleComplete={toggleComplete} todo={todo} />
      </div>
    </div>
  );
};

export default App;
