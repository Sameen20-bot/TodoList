import React, { useState } from "react";
import TodoList from "./TodoList";

const TodoForm = ({ add, todo, toggleComplete }) => {
  const [input, setInput] = useState("");
  // const [loading, setloading] = useState(false);

  const handleInput = (e) => {
    e.preventDefault();
    if (input === "") {
      return;
    }
    // setloading(true);
    add(input.trim());
    setInput("");
  };

  return (
    <div className="form-add">
      <form
        onSubmit={(e) => handleInput(e)}
        action="#"
        className="todo-add-form"
      >
        <input
          className="input-form"
          type="text"
          placeholder="Add a new todo..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button className="add-btn">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="lucide lucide-plus w-5 h-5"
            data-lov-id="src/components/TodoInput.tsx:35:8"
            data-lov-name="Plus"
            data-component-path="src/components/TodoInput.tsx"
            data-component-line="35"
            data-component-file="TodoInput.tsx"
            data-component-name="Plus"
            data-component-content="%7B%22className%22%3A%22w-5%20h-5%22%7D"
          >
            <path d="M5 12h14"></path>
            <path d="M12 5v14"></path>
          </svg>
        </button>
      </form>
      {/* {todo.length > 0 ? (
        <div className="todo-lists">
          <ul className="todos-lists">
            {todo.map((val) => (
              <form key={val.id} className="todo-items">
                <input
                  type="checkbox"
                  id={`task-${val.id}`}
                  onChange={() => toggleComplete(todo.id)}
                />
                <label for={`task-${val.id}`}>
                  <span>{val.text}</span>
                </label>
              </form>
            ))}
          </ul>
        </div>
      ) : (
        <div className="todo-empty">
          <div id="icon">📝</div>
          <h3 id="icon-head">No todos yet</h3>
          <p id="icon-text">Add your first todo to get started!</p>
        </div>
      )} */}
    </div>
  );
};

export default TodoForm;
