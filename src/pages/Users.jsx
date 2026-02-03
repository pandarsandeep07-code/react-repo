export default function Users() {
  const users = [
    { id: 1, name: "Ravi", email: "ravi@gmail.com"  ,number : "7874847494"},
    { id: 2, name: "Anita", email: "anita@gmail.com" , number : "7484748349"},
  ];

  return (
    <>
      <h2>Users</h2>

      <table className="table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Mobile Number</th>

          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.name}</td>
              <td>{u.email}</td>
               <td>{u.number}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
