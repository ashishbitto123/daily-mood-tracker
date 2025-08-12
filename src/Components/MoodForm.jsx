import React from "react";

const MoodForm = ({ mood, setMood, note, setNote, handleSubmit }) => {
  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-4">
        <label htmlFor="mood" className="form-label fw-semibold">
          Mood Level: {mood}
        </label>
        <input
          type="range"
          min="1"
          max="10"
          value={mood}
          onChange={(e) => setMood(Number(e.target.value))}
          className="form-range"
          id="mood"
        />
        <div className="d-flex justify-content-between text-muted small">
          <span>😞 1</span>
          <span>😊 10</span>
        </div>
      </div>

      <div className="mb-4">
        <label htmlFor="note" className="form-label fw-semibold">
          Optional Note:
        </label>
        <textarea
          id="note"
          className="form-control"
          rows="4"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="How are you feeling today?"
        ></textarea>
      </div>

      <div className="text-center">
        <button type="submit" className="btn btn-primary btn-lg px-5">
          Save Mood
        </button>
      </div>
    </form>
  );
};

export default MoodForm;
