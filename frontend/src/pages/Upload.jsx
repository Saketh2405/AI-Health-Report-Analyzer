import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Upload() {
  const [file, setFile] = useState(null);
  const [analysis, setAnalysis] = useState("");
  const [success, setSuccess] = useState("");

  const navigate = useNavigate();

  const uploadFile = async () => {
    if (!file) {
      alert("Please select a PDF file");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await axios.post(
        "http://localhost:8081/api/report/upload",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        },
      );

      setAnalysis(response.data.analysis);
      setSuccess("Report uploaded successfully!");
    } catch (error) {
      console.log(error);
      alert("Upload Failed");
    }
  };

  return (
    <div className="page-container">
      <div className="glass-card">
        <button
          className="btn btn-outline-light mb-4"
          onClick={() => navigate("/dashboard")}
        >
          ← Dashboard
        </button>

        <h1 className="main-title">Upload Health Report</h1>

        <div className="mb-4">
          <input
            className="form-control"
            type="file"
            accept=".pdf"
            onChange={(e) => setFile(e.target.files[0])}
          />
        </div>

        <button className="btn btn-primary w-100 mb-4" onClick={uploadFile}>
          Upload & Analyze
        </button>

        {success && (
          <div className="alert alert-success text-center">{success}</div>
        )}

        <textarea
          className="form-control"
          rows="15"
          value={analysis}
          readOnly
        />
      </div>
    </div>
  );
}

export default Upload;
