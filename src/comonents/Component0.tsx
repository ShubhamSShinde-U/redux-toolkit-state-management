import { useDispatch, useSelector } from "react-redux";
import { addCount, reduceCount } from "../app/slices/counterSlice";

function Component0() {
  const count = useSelector((state: any) => state.counter.count);
  const dispatch = useDispatch();

  return (
    <div>
      <div>Count :{count} </div>
      <button onClick={() => dispatch(addCount())}>Add</button>
      <button onClick={() => dispatch(reduceCount())}>Minus</button>
    </div>
  );
}

export default Component0;
