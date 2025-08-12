
import React from 'react';

const DateFilter = ({ fromDate, toDate, setFromDate, setToDate }) => (
  <div className="flex gap-4 mb-4">
    <input
      type="date"
      value={fromDate}
      onChange={(e) => setFromDate(e.target.value)}
      className="px-3 py-1 border rounded"
    />
    <input
      type="date"
      value={toDate}
      onChange={(e) => setToDate(e.target.value)}
      className="px-3 py-1 border rounded"
    />
  </div>
);

export default DateFilter;