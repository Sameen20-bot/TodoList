import React, { useState } from "react";

const TodoList = ({ toggleComplete, todo }) => {
  const [activeSelect, setActiveSelect] = useState("all");

  const handlePress = (select) => {
    setActiveSelect(select);
  };
  return (
    <>
      <hr id="line"></hr>
      <div className="btnContainer">
        <button
          id="all"
          className={`btn ${activeSelect === "all" ? "active" : ""}`}
          onClick={() => handlePress("all")}
        >
          All
        </button>
        <button
          id="active"
          className={`btn ${activeSelect === "active" ? "active" : ""}`}
          onClick={() => handlePress("active")}
        >
          Active
        </button>
        <button
          id="complete"
          className={`btn ${activeSelect === "complete" ? "active" : ""}`}
          onClick={() => handlePress("complete")}
        >
          Completed
        </button>
      </div>
      {todo.length > 0 ? (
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
      )}
    </>
  );
};

export default TodoList;
