import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {
  const navigate = useNavigate();
  const [count, setCount] = useState(0);

  useEffect(() => {
    axios
      .get("http://localhost:8081/api/report/count")
      .then((response) => {
        setCount(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "80px" }}>
      <h1>AI Health Report Analyzer</h1>

      <h3>Total Reports Uploaded: {count}</h3>

      <br />

      <Link to="/upload">
        <button>Upload New Report</button>
      </Link>

      <br />
      <br />

      <Link to="/history">
        <button>View Previous Reports</button>
      </Link>

      <br />
      <br />

      <button onClick={logout}>Logout</button>
    </div>
  );
}

export default Dashboard;
