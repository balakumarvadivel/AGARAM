import React, { useState } from 'react';
import { festivals } from '../data/festivals';

const monthNames = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

function formatDateDisplay(dateStr) {
  if (!dateStr) return '';
  const [year, month, day] = dateStr.split('-').map(Number);
  if (!year || !month || !day) return dateStr;
  return `${day} ${monthNames[month - 1]} ${year}`;
}

export default function FestivalDetails({ selectedDate }) {
  const selectedFestivals = festivals[selectedDate] || [];
  const formattedDateStr = formatDateDisplay(selectedDate);

  return (
    <section className="festival-details-section" aria-live="polite">
      <div className="selected-date-header">
        <h2 className="selected-date-title">{formattedDateStr}</h2>
      </div>

      <div className="festival-list">
        {selectedFestivals.length > 0 ? (
          selectedFestivals.map((festival, index) => (
            <FestivalCard key={`${festival.name}-${index}`} festival={festival} />
          ))
        ) : (
          <div className="no-festival-message">
            No major festival is associated with this date.
          </div>
        )}
      </div>
    </section>
  );
}

function FestivalCard({ festival }) {
  const [imgError, setImgError] = useState(false);

  return (
    <article className="festival-card">
      <div className="festival-card-header">
        <h3 className="festival-name">{festival.name}</h3>
        <div className="festival-badges">
          {festival.region && <span className="festival-region-badge">{festival.region}</span>}
          {festival.category && <span className="festival-category-badge">{festival.category}</span>}
        </div>
      </div>

      {festival.image && !imgError ? (
        <div className="festival-image-container">
          <img
            src={festival.image}
            alt={`${festival.name} festival`}
            className="festival-image"
            onError={() => setImgError(true)}
            loading="lazy"
          />
        </div>
      ) : (
        <div className="festival-image-placeholder">
          <span>{festival.name}</span>
        </div>
      )}

      <p className="festival-description">{festival.description}</p>
    </article>
  );
}
