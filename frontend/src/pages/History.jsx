import { useEffect, useState } from "react";
import axios from "axios";

function History() {
  const [reports, setReports] = useState([]);

  useEffect(() => {
    loadReports();
  }, []);

  const loadReports = () => {
    axios
      .get("http://localhost:8081/api/report/history")
      .then((response) => {
        setReports(response.data);
      })
      .catch((error) => {
        console.error(error);
      });
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Report History</h1>

      <table
        border="1"
        style={{
          margin: "20px auto",
          width: "95%",
          borderCollapse: "collapse",
        }}
      >
        <thead>
          <tr>
            <th>ID</th>
            <th>File Name</th>
            <th>Analysis Preview</th>
          </tr>
        </thead>

        <tbody>
          {reports.map((report) => (
            <tr key={report.id}>
              <td>{report.id}</td>

              <td>{report.fileName}</td>

              <td
                style={{
                  maxWidth: "600px",
                  wordBreak: "break-word",
                }}
              >
                {report.analysis
                  ? report.analysis.substring(0, 250) + "..."
                  : ""}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default History;
