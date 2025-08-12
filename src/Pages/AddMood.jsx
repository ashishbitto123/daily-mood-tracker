import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import Header from "../Components/Header";
import Footer from "../Components/Footer";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { useParams, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";


const AddMood = () => {
  const [mood, setMood] = useState("");
  const [note, setNote] = useState("");
  const [date, setDate] = useState("");
   const [isEditMode, setIsEditMode] = useState(false);
  const previewRef = useRef();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!mood || isNaN(mood) || mood < 0 || mood > 10) {
      alert("Please enter a mood between 0 and 10.");
      return;
    }

    const moodEntry = {
      mood: Number(mood),
      note,
      date: date || new Date().toISOString().split("T")[0],
    };

    try {
      await axios.post("http://localhost:3001/moods", moodEntry);
       Swal.fire({
        icon: "success",
        title: "Mood Saved!",
        text: "Your mood entry has been successfully saved.",
      });
      setMood("");
      setNote("");
      setDate("");
      
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Save Failed",
        text: "Could not save your mood. Please check your connection or try again.",
      });
      console.error(error);
    }
  };

  const handleDownload = async () => {
    const input = previewRef.current;
    const canvas = await html2canvas(input);
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF();
    pdf.addImage(imgData, "PNG", 10, 10, 190, 0);
    pdf.save(`mood-${date || "entry"}.pdf`);
     Swal.fire({
      icon: "info",
      title: "PDF Downloaded",
      text: "Your mood preview has been downloaded as PDF.",
    });
  };
  return (
    <>
      <Header />
      <div className="container py-5">
        <h2 className="text-center text-primary mb-4">
          {isEditMode ? "✏️ Edit Mood Entry" : "📝 Log Your Mood"}
        </h2>

       
        <div className="text-center mb-4">
          <div className="d-flex justify-content-center gap-3 flex-wrap small">
            <span>😔 0 - Very Low</span>
            <span>😕 3 - Low</span>
            <span>😐 5 - Neutral</span>
            <span>😊 7 - Good</span>
            <span>😁 10 - Excellent</span>
          </div>
        </div>

        <form className="mx-auto bg-white p-4 rounded shadow-sm" style={{ maxWidth: "500px" }} onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Mood (0 - 10):</label>
            <input
              type="number"
              className="form-control"
              min="0"
              max="10"
              value={mood}
              onChange={(e) => setMood(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Note:</label>
            <textarea
              className="form-control"
              rows="3"
              value={note}
              onChange={(e) => setNote(e.target.value)}
            ></textarea>
          </div>

          <div className="mb-3">
            <label className="form-label">Date:</label>
            <input
              type="date"
              className="form-control"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>

          <button type="submit" className="btn btn-primary w-100">
            {isEditMode ? "Update Mood" : "Submit Mood"}
          </button>
        </form>

      
        {(mood || note || date) && (
          <>
            <div className="mt-5 p-4 bg-light rounded shadow-sm" ref={previewRef}>
              <h5 className="mb-3">📄 Mood Entry Preview</h5>
              <p><strong>Mood:</strong> {mood}/10</p>
              <p><strong>Date:</strong> {date}</p>
              {note && <p><strong>Note:</strong> {note}</p>}
            </div>

            <div className="text-center mt-3">
              <button onClick={handleDownload} className="btn btn-success">
                📥 Download as PDF
              </button>
            </div>
          </>
        )}

      
        <div className="mt-5 text-center">
          <blockquote className="blockquote fst-italic text-muted">
            "Tracking your emotions daily is a small act of self-love that leads to big transformations."
          </blockquote>
        </div>

      
        <div className="alert alert-info mt-4 text-center">
          🌟 Don't forget: Your future self will thank you for showing up today!
        </div>
      </div>
      <Footer />
    </>
  );
};

export default AddMood;
