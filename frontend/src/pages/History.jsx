import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function History() {
  const [reports, setReports] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("http://localhost:8081/api/report/history")
      .then((response) => {
        setReports(response.data);
      })
      .catch((error) => {
        console.error("Error fetching reports:", error);
      });
  }, []);

  return (
    <div className="page-container">
      <div className="glass-card">
        <button
          className="btn btn-outline-light mb-4"
          onClick={() => navigate("/dashboard")}
        >
          ← Dashboard
        </button>

        <h1 className="main-title">Report History</h1>

        <h5
          className="text-center mb-4"
          style={{
            color: "#38bdf8",
            fontWeight: "bold",
          }}
        >
          Total Reports: {reports.length}
        </h5>

        <table className="table table-bordered table-hover bg-white">
          <thead
            style={{
              backgroundColor: "#0f172a",
              color: "white",
            }}
          >
            <tr>
              <th>ID</th>
              <th>File Name</th>
              <th>Uploaded On</th>
              <th>Analysis Preview</th>
            </tr>
          </thead>

          <tbody>
            {reports.map((report) => (
              <tr key={report.id}>
                <td>{report.id}</td>

                <td
                  style={{
                    maxWidth: "250px",
                    wordBreak: "break-word",
                  }}
                >
                  {report.fileName}
                </td>

                <td>
                  {report.createdAt
                    ? new Date(report.createdAt).toLocaleDateString()
                    : "-"}
                </td>

                <td>
                  {report.analysis
                    ? report.analysis.substring(0, 50) + "..."
                    : "No Analysis"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default History;
