import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { Provider } from "react-redux";
import { store } from "./app/store.ts";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>
);


function MyComponent() {
  const count = useSelector((state: any) => state.counter);
  const dispatch = useDispatch();
  return (
    <div>
      <div>Count :{count} </div>
      <div onClick={() => dispatch(addCount())}>Add</div>
    </div>
  );
}

export default MyComponent;
