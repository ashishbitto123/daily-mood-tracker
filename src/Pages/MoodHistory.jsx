import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import Header from "../Components/Header";
import Footer from "../Components/Footer";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
const History = () => {
  const [moods, setMoods] = useState([]);
  const [filteredMoods, setFilteredMoods] = useState([]);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const pdfRef = useRef();
const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);


  useEffect(() => {
    fetchMoods();
  }, []);

  const fetchMoods = async () => {
    try {
      const res = await axios.get("http://localhost:3001/moods?_sort=date&_order=desc");
      setMoods(res.data);
      setFilteredMoods(res.data);
    } catch (error) {
      console.error("Error loading moods:", error);
      Swal.fire("Error", "Could not load mood data. Please check server.", "error");
    }
  };

  const handleFilter = () => {
    if (!startDate || !endDate) {
      Swal.fire("Missing Dates", "Please choose both start and end dates.", "warning");
      return;
    }

    const filtered = moods.filter((mood) => mood.date >= startDate && mood.date <= endDate);
    setFilteredMoods(filtered);
  };

  const handleReset = () => {
    setStartDate("");
    setEndDate("");
    setFilteredMoods(moods);
  };

  const handleDelete = async (id) => {
    Swal.fire({
      title: "Delete Entry?",
      text: "You cannot recover this mood after deleting.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, Delete",
      cancelButtonText: "Cancel",
      
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await axios.delete(`http://localhost:3001/moods/${id}`);
          const updated = moods.filter((m) => m.id !== id);
          setMoods(updated);
          setFilteredMoods(updated);
          Swal.fire("Deleted!", "Mood entry has been removed.", "success");
        } catch (error) {
          Swal.fire("Error", "Could not delete. Try again.", "error");
        }
      }
    });
  };

  const handleDownloadPDF = async () => {
    const input = pdfRef.current;
    const canvas = await html2canvas(input);
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF();
    pdf.addImage(imgData, "PNG", 10, 10, 190, 0);
    pdf.save("mood-history.pdf");

    Swal.fire("Downloaded", "Your mood history was downloaded as a PDF.", "success");
  };

  return (
    <>
      <Header />
      <div className="container py-5">
        <h2 className="text-center text-primary fw-bold mb-4">📅 Mood History</h2>

        <div className="row justify-content-center mb-4">
          <div className="col-md-3 mb-2">
            <input
              type="date"
              className="form-control"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
          </div>
          <div className="col-md-3 mb-2">
            <input
              type="date"
              className="form-control"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
            />
          </div>
          <div className="col-md-3 d-flex gap-2">
            <button className="btn btn-primary w-100" onClick={handleFilter}>
              🔍 Filter
            </button>
            <button className="btn btn-outline-secondary w-100" onClick={handleReset}>
              🔄 Reset
            </button>
          </div>
        </div>

   
        {filteredMoods.length > 0 && (
          <div className="text-end mb-3">
            <button className="btn btn-success" onClick={handleDownloadPDF}>
              📄 Download PDF
            </button>
          </div>
        )}

      
        <div ref={pdfRef}>
          {filteredMoods.length === 0 ? (
            <div className="text-center text-muted py-4">
              <p>No mood entries found for the selected range.</p>
            </div>
          ) : (
            <div className="row g-4">
              {filteredMoods.map((entry) => (
                <div className="col-md-4" key={entry.id}>
                  <div className="card shadow-sm h-100 border-0 rounded-4">
                    <div className="card-body">
                      <h5 className="card-title text-primary">Mood: {entry.mood}/10</h5>
                      <p className="text-muted mb-2">📅 {entry.date}</p>
                      {entry.note && (
                        <p className="card-text">
                          <strong>📝 Note:</strong> {entry.note}
                        </p>
                      )}

                    
                      {!isGeneratingPDF && (
                        <div className="d-flex justify-content-between mt-3">
                          <Link to={`/edit/${entry.id}`} className="btn btn-sm btn-outline-primary">
                            ✏️ Edit
                          </Link>
                          <button
                            className="btn btn-sm btn-danger"
                            onClick={() => handleDelete(entry.id)}
                          >
                            🗑️ Delete
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default History;
