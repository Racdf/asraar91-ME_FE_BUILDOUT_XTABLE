export default function Table({ data }){
  return (
    <table>
      <thead>
        <tr>
          <th>Date</th>
          <th>Views</th>
          <th>Article</th>
        </tr>
      </thead>
      <tbody>
        {data.map((row, index) => (
          <tr key={index}>
            <td>{row.date}</td>
            <td>{row.views}</td>
            <td>{row.article}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}