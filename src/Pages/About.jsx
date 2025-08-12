import React from 'react';
import Header from '../Components/Header';
import Footer from '../Components/Footer'; 

const About = () => (
  <>
    <Header />
    <div className="container mt-5 mb-5">
      <h2 className="text-primary mb-3">About Daily Mood Tracker</h2>
      <p className="lead text-secondary">
        Your emotional well-being matters. The Daily Mood Tracker is designed to help you become more mindful, recognize emotional patterns, and take steps toward better mental health.
      </p>

      <h4 className="mt-4">🌟 Why Use This App?</h4>
      <p>
        Life can get busy, and we often overlook how we feel. This app provides a simple and effective way to check in with your emotions and reflect on your day. Over time, you’ll start to see patterns that can help you understand yourself better.
      </p>

      <h4 className="mt-4">🛠️ Features:</h4>
      <ul className="list-unstyled ps-3">
        <li>✅ <strong>Log Daily Moods:</strong> Choose how you feel and add personal notes for context.</li>
        <li>📊 <strong>View Trends:</strong> Track your mood patterns with visual graphs and timelines.</li>
        <li>🗓️ <strong>Date Range Filters:</strong> View mood history for specific weeks or months.</li>
        <li>🔍 <strong>Search & Filter:</strong> Quickly find entries by date or keyword.</li>
        <li>📁 <strong>Export Reports:</strong> Download your mood history as a PDF for sharing or self-reflection.</li>
      </ul>

      <h4 className="mt-4">💡 Who is this for?</h4>
      <p>
        Whether you're dealing with stress, anxiety, or just want to improve self-awareness, this app is built for everyone. Students, professionals, parents — anyone can benefit from daily emotional check-ins.
      </p>

      <h4 className="mt-4">🔐 Privacy First</h4>
      <p>
        Your entries are stored locally or securely with our backend (depending on your setup), and we do not share any data. Your emotional journey is private and safe.
      </p>

      <h4 className="mt-4">🚀 Start Today</h4>
      <p>
        Every small step counts. Begin tracking your mood today and take the first step towards a more mindful, emotionally aware you.
      </p>
    </div>
    <Footer />
  </>
);

export default About;
