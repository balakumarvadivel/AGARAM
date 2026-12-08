import React, { useState } from 'react';
import FestivalCalendar from './components/FestivalCalendar';
import FestivalDetails from './components/FestivalDetails';
import './App.css';

export default function App() {
  // Initial state set to August 26, 2026 as per reference specs
  const [selectedDate, setSelectedDate] = useState("2026-08-26");

  return (
    <div className="app-wrapper">
      <header className="app-header">
        <h1 className="app-title">
          Indian Festive Calendar
          <span className="app-year-badge">2026</span>
        </h1>
      </header>

      <main className="app-main-grid">
        {/* Festival Details on LEFT */}
        <FestivalDetails selectedDate={selectedDate} />

        {/* Calendar Card on RIGHT */}
        <FestivalCalendar
          selectedDate={selectedDate}
          onSelectDate={setSelectedDate}
        />
      </main>
    </div>
  );
}
