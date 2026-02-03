export default function Purohits() {
  const purohits = [
    { id: 1, name: "Pandit Sharma", experience: "10 years" },
    { id: 2, name: "Pandit Rao", experience: "7 years" },
  ];

  return (
    <>
      <h2>Purohits</h2>

      <table className="table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Experience</th>
          </tr>
        </thead>
        <tbody>
          {purohits.map((p) => (
            <tr key={p.id}>
              <td>{p.name}</td>
              <td>{p.experience}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
