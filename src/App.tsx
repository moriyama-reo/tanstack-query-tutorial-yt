import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import "./App.css";
// import TodoList from "./components/TodoList";
// import LoginForm from "./components/LoginForm";
import OrderForm from "./components/OrderForm";
import OrderList from "./components/OrderList";

// import Posts from "./components/Posts";
import { useState } from "react";
// import Post from "./components/Post";
import ToggleButton from "./components/ToggleButton";

const queryClient = new QueryClient();

function App() {
  // const [postId, setPostId] = useState(-1);
  const [view, setView] = useState<"list" | "form">("form");

  return (
    <>
      {/* // <QueryClientProvider client={queryClient}>
    //   {postId > -1 ? <Post postId={postId} /> : <Posts setPostId={setPostId} />}
    // </QueryClientProvider> */}
      {/* <TodoList /> */}
      {/* <LoginForm /> */}
      {/* <Router>
        <Routes>
        <Route path ="/" element={<OrderForm />} />
        <Route path ="/orders" element={<OrderList />} />
        </Routes>
        </Router> */}

      <QueryClientProvider client={queryClient}>
        {/* {orderId > -1 ? (
          <OrderForm orderId={orderId} />
        ) : (
          <OrderList setOrderId={setOrderId} />
        )} */}

        {
          // ToggleButtonで表示切替
        }
        <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
          <ToggleButton
            label="注文フォーム"
            active={view === "form"}
            onClick={() => setView("form")}
          />
          <ToggleButton
            label="注文一覧"
            active={view === "list"}
            onClick={() => setView("list")}
          />
        </div>
        {view === "form" ? <OrderForm /> : <OrderList />}
        {/* <OrderForm />
        <br />
        <OrderList /> */}
      </QueryClientProvider>
    </>
  );
}

export default App;
