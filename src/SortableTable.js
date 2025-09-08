import { useState, useEffect } from 'react';
import Table from './Table';

export default function SortableTable({ initialData }){
  const [sortedData, setSortedData] = useState([]);

  useEffect(() => {
    setSortedData([...initialData]);
  }, [initialData]);

  const sortByDate = () => {
    const sorted = [...initialData].sort((a, b) => {
      const dateComparison = new Date(b.date) - new Date(a.date);
      if (dateComparison !== 0) {
        return dateComparison;
      }
      return b.views - a.views;
    });
    setSortedData(sorted);
  };

  const sortByViews = () => {
    const sorted = [...initialData].sort((a, b) => {
      const viewsComparison = b.views - a.views;
      if (viewsComparison !== 0) {
        return viewsComparison;
      }
      return new Date(b.date) - new Date(a.date);
    });
    setSortedData(sorted);
  };

  return (
    <div className="table-container">
      <h1>Date and Views Table</h1>
      <div className="sort-buttons">
        <button onClick={sortByDate}>Sort by Date</button>
        <button onClick={sortByViews}>Sort by Views</button>
      </div>
      <Table data={sortedData} />
    </div>
  );
}