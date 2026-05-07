import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {

  const [tasks, setTasks] = useState([]);

  useEffect(() => {

    axios.get(
      "http://localhost:5000/api/tasks",
      {
        headers: {
          "x-auth-token":
            localStorage.getItem("token")
        }
      }
    )
    .then(res => setTasks(res.data));

  }, []);

  return (

    <div style={{ padding: "40px" }}>

      <h2>Dashboard</h2>

      {
        tasks.map(task => (

          <div key={task._id}>

            {task.title} - {task.status}

          </div>
        ))
      }

    </div>
  );
}

export default Dashboard;