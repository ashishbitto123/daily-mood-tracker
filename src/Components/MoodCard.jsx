import React from 'react';
import { format } from 'date-fns';

const MoodCard = ({ mood }) => (
  <div className="bg-white shadow rounded-lg p-4">
    <p>Date: {format(new Date(mood.date), 'yyyy-MM-dd')}</p>
    <p>Mood: {mood.mood}</p>
    <p>Note: {mood.note}</p>
  </div>
);

export default MoodCard;
