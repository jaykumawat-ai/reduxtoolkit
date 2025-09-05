import { useSelector } from "react-redux";

function Welcome() {
  const counting = useSelector((state) => state.counter.count);
  return (
    <div>
      <h1>Welcome to JS world</h1>
      <h1>{counting}</h1>
    </div>
  )
}

export default Welcome