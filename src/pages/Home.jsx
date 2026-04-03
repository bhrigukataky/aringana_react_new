import { useState } from "react";

function Home() {
  const [count, setCount] = useState(0);

  return (
    <div className= "container">
      <h1>Welcome</h1>
      <p>Hello, I am Aringana Borah, a student currently pursuing my studies in Computer Applications.I am passionate about web development and learning new technologies like HTML,CSS,JavaScript and React.</p>

      <button onClick={() => setCount(count + 1)}>
        Clicked {count} times
      </button>
    </div>
  );
}

export default Home;