import React, { useState } from "react";


const TodoItem = ({todo}) =>{
  return(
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
  )
  
}