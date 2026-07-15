import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {
  const navigate = useNavigate();
  const [count, setCount] = useState(0);

  useEffect(() => {
    axios
      .get("http://localhost:8081/api/report/history")
      .then((res) => setCount(res.data.length))
      .catch(console.error);
  }, []);

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="page-container">
      <div className="glass-card">
        <h1 className="main-title">AI Health Report Analyzer</h1>

        <div className="text-center mb-5">
          <h4>Total Reports Uploaded</h4>
          <div className="stats-number">{count}</div>
        </div>

        <div className="d-grid gap-3">
          <Link to="/upload">
            <button className="btn btn-primary btn-lg w-100">
              Upload New Report
            </button>
          </Link>

          <Link to="/history">
            <button className="btn btn-success btn-lg w-100">
              View Report History
            </button>
          </Link>

          <button className="btn btn-danger btn-lg" onClick={logout}>
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
