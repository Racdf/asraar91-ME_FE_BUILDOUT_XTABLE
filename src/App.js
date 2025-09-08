
import SortableTable from './SortableTable';
import data from './data.json';

export default function App(){
  return (
    <div className="App">
      <SortableTable initialData={data} />
    </div>
  );
}