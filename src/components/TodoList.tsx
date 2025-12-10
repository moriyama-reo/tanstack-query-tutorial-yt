// ToDoリストコンポーネント（useReducer版）

import { useReducer, useState } from "react";

type Action = { type: "add"; text: string } | { type: "delete"; id: number };

type TodoType = {
  id: number;
  text: string;
};

const reducer = (todos: TodoType[], action: Action) => {
  switch (action.type) {
    case "add":
      return [...todos, { id: Date.now(), text: action.text }];
    case "delete":
      return todos.filter((todo) => todo.id !== action.id);
    default:
      return todos;
  }
};

const Todo = () => {
  const [todos, dispatch] = useReducer(reducer, []);

  const [text, setText] = useState("");

  const handleAdd = () => {
    if (text.trim()) {
      dispatch({ type: "add", text });
      setText("");
    }
  };

  return (
    <div>
      <div>ToDo List</div>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="タスクを入力してください"
      />
      <button onClick={handleAdd}>Add Task</button>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            {todo.text}

            <button onClick={() => dispatch({ type: "delete", id: todo.id })}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Todo;
