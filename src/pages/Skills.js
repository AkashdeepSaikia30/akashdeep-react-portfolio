import { useEffect, useState } from "react";

function Skills() {
  const [users, setUsers] = useState([]);

  // Fetch users from API
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div>
      <h1>My Skills 💻</h1>

      {/* Technical Skills */}
      <div className="card">
        <h2>Technical Skills</h2>
        <ul>
          <li>HTML, CSS, JavaScript</li>
          <li>React JS</li>
          <li>Node.js & Express</li>
          <li>MongoDB</li>
        </ul>
      </div>

      {/* Soft Skills */}
      <div className="card">
        <h2>Soft Skills</h2>
        <ul>
          <li>Communication</li>
          <li>Teamwork</li>
          <li>Problem Solving</li>
          <li>Time Management</li>
          <li>Adaptability</li>
        </ul>
      </div>

      {/* API Users */}
      <div className="card">
        <h2>Users from API</h2>

        {users.map((user) => (
          <p key={user.id}>{user.name}</p>
        ))}
      </div>
    </div>
  );
}

export default Skills;


