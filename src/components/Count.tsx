// カウンターコンポーネント（useReducer版）

import { useReducer } from "react";

type Action = { type: "increment" } | { type: "decrement" };

const reducer = (state: number, action: Action) => {
  switch (action.type) {
    case "increment":
      return state + 1;
    case "decrement":
      return state - 1;
    default:
      return state;
  }
};

const Count = () => {
  const [state, dispatch] = useReducer(reducer, 0);
  return (
    <>
      <h1>useReducer</h1>
      <p>カウント：{state}</p>
      <button onClick={() => dispatch({ type: "increment" })}> + </button>
      <button onClick={() => dispatch({ type: "decrement" })}> - </button>
    </>
  );
};

export default Count;
