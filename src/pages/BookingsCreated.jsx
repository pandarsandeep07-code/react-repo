import { useBookings } from "../context/BookingContext";

export default function BookingsCreated() {
  const { bookings } = useBookings();

  return (
    <>
      <h2>Bookings Created</h2>

      {bookings.length === 0 ? (
        <p>No bookings yet.</p>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>Pooja</th>
              <th>Purohit</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((b) => (
              <tr key={b.id}>
                <td>{b.pooja}</td>
                <td>{b.purohit}</td>
                <td>{b.date}</td>
                <td>{b.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
