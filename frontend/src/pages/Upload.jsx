import { useState } from "react";
import axios from "axios";

function Upload() {
  const [file, setFile] = useState(null);
  const [analysis, setAnalysis] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  const uploadFile = async () => {
    if (!file) {
      alert("Select PDF");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      setLoading(true);
      setSuccess("");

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
      setFile(null);
    } catch (error) {
      console.log(error);
      alert("Upload Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h1>Upload Health Report</h1>

      <input
        type="file"
        accept=".pdf"
        onChange={(e) => setFile(e.target.files[0])}
      />

      <br />
      <br />

      <button onClick={uploadFile} disabled={loading}>
        {loading ? "Analyzing..." : "Upload & Analyze"}
      </button>

      <br />
      <br />

      {success && <h3 style={{ color: "lightgreen" }}>{success}</h3>}

      <textarea rows="20" cols="100" value={analysis} readOnly />
    </div>
  );
}

export default Upload;
