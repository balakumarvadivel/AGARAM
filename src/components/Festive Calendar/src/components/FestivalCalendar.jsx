import React, { useState } from 'react';
import { festivals } from '../data/festivals';

const monthNames = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

const weekdayLabels = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

export default function FestivalCalendar({ selectedDate, onSelectDate }) {
  // Initialize to August 2026
  const [currentDate, setCurrentDate] = useState(new Date(2026, 7, 1));

  const currentYear = currentDate.getFullYear();
  const currentMonth = currentDate.getMonth();

  const goToPreviousMonth = () => {
    setCurrentDate(prev => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
  };

  const goToNextMonth = () => {
    setCurrentDate(prev => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
  };

  const handleDateClick = (day) => {
    const monthStr = String(currentMonth + 1).padStart(2, '0');
    const dayStr = String(day).padStart(2, '0');
    const dateKey = `${currentYear}-${monthStr}-${dayStr}`;
    onSelectDate(dateKey);
  };

  const generateCalendarDays = () => {
    const firstDayIndex = new Date(currentYear, currentMonth, 1).getDay();
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

    const days = [];

    // Empty lead cells for alignment
    for (let i = 0; i < firstDayIndex; i++) {
      days.push(<div key={`empty-${i}`} className="calendar-day empty-day" />);
    }

    // Days of current month
    for (let day = 1; day <= daysInMonth; day++) {
      const monthStr = String(currentMonth + 1).padStart(2, '0');
      const dayStr = String(day).padStart(2, '0');
      const dateKey = `${currentYear}-${monthStr}-${dayStr}`;

      const isSelected = selectedDate === dateKey;
      const hasFestivals = festivals[dateKey] && festivals[dateKey].length > 0;

      days.push(
        <button
          key={`day-${day}`}
          type="button"
          className={`calendar-day ${isSelected ? 'selected' : ''} ${hasFestivals ? 'has-festivals' : ''}`}
          onClick={() => handleDateClick(day)}
          aria-label={`${day} ${monthNames[currentMonth]} ${currentYear}`}
        >
          {day}
        </button>
      );
    }

    return days;
  };

  return (
    <aside className="calendar-card-container">
      <div className="calendar-card-header">
        <button
          type="button"
          className="calendar-nav-arrow"
          onClick={goToPreviousMonth}
          aria-label="Previous month"
        >
          &lt;
        </button>
        <h2 className="calendar-header-title">
          {monthNames[currentMonth]} {currentYear !== 2026 ? currentYear : ''}
        </h2>
        <button
          type="button"
          className="calendar-nav-arrow"
          onClick={goToNextMonth}
          aria-label="Next month"
        >
          &gt;
        </button>
      </div>

      <div className="calendar-card-body">
        <div className="calendar-weekdays-row">
          {weekdayLabels.map(label => (
            <div key={label} className="weekday-header-cell">
              {label}
            </div>
          ))}
        </div>

        <div className="calendar-grid">
          {generateCalendarDays()}
        </div>
      </div>
    </aside>
  );
}
