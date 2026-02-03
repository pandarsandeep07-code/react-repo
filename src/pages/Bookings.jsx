import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useBookings } from "../context/BookingContext";

export default function Bookings() {
  const navigate = useNavigate();
  const { addBooking } = useBookings();

  const [form, setForm] = useState({
    pooja: "",
    purohit: "",
    date: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.pooja || !form.purohit || !form.date) return;

    addBooking({
      id: Date.now(),
      ...form,
      status: "Confirmed",
    });

    alert("🎉 Booking Successful!");

    navigate("/dashboard/bookings-created");
  };

  return (
    <div className="booking-page">
      <h2>Book Pooja Service</h2>

      <form className="booking-form" onSubmit={handleSubmit}>
        <label>Pooja Type</label>
        <select name="pooja" onChange={handleChange} required>
          <option value="">Select Pooja</option>
          <option value="Satyanarayana Pooja">Satyanarayana Pooja</option>
          <option value="Ganapathi Homam">Ganapathi Homam</option>
        </select>

        <label>Purohit</label>
        <select name="purohit" onChange={handleChange} required>
          <option value="">Select Purohit</option>
          <option value="Pandit Sharma">Pandit Sharma</option>
          <option value="Pandit Rao">Pandit Rao</option>
        </select>

        <label>Date</label>
        <input type="date" name="date" onChange={handleChange} required />

        <button type="submit">Confirm Booking</button>
      </form>
    </div>
  );
}
