import { useState } from "react";
import "./index.css";

function App() {
  const [loading, setLoading] = useState(false);

  const downloadInvoice = async () => {
    try {
      setLoading(true);

      const response = await fetch(
        "http://localhost:5000/api/invoice/generate-invoice"
      );

      const blob = await response.blob();

      const url = window.URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.download = "invoice.pdf";

      document.body.appendChild(link);
      link.click();
      link.remove();

      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.log(error);
      alert("Failed to download PDF");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h1>Invoice PDF Generator</h1>
        <p>Generate and download invoice PDF from backend API</p>

        <button onClick={downloadInvoice}>
          {loading ? "Generating..." : "Download Invoice"}
        </button>
      </div>
    </div>
  );
}

export default App;