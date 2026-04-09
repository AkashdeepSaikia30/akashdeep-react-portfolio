import { useState } from "react";

function Home() {
  const [count, setCount] = useState(0);

  return (
    <div className="card">
      <h1>Hi, I'm Akashdeep Saikia 👋</h1>

      <p>
        I am a B.Tech 2nd year student with a passion for coding and real world problem solving. Currently, strengthening my proficiency in Data Structures and also have an interest in data science and analytics. Enthusiastic about programming and exploring new technologies to apply them to real world applications. Eager to apply data-driven approaches and continuously enhance technical expertise.
      </p>

      <h2>Counter: {count}</h2>

      <button onClick={() => setCount(count + 1)}>
        Click Me
      </button>
    </div>
  );
}

export default Home;

