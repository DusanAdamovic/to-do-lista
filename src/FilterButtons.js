import React from 'react';

function FilterButtons({ onClearAll, onUndoDelete }) {
  return (
    <div>
      <button className="button" onClick={onClearAll}>Clear All</button>
      <button className="button" onClick={onUndoDelete}>Undo</button> 
    </div>
  );
}

export default FilterButtons;
