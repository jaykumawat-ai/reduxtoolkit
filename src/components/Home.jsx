import { useSelector } from "react-redux";

function Home() {
  const counting = useSelector((state) => state.counter.count);
  return (
    <div>
      <h1>hello world</h1>
      <h1>{counting}</h1>
    </div>
  )
}

export default Home