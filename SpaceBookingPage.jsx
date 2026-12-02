import { useState } from "react";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

// Replace these options with the spaces returned by your API if you have a
// GET /spaces endpoint.
const SPACES = [
  { id: "study-room-1", name: "Study Room 1" },
  { id: "study-room-2", name: "Study Room 2" },
  { id: "computer-lab", name: "Computer Lab" },
];

export default function SpaceBookingPage() {
  const [form, setForm] = useState({
    spaceId: "",
    date: "",
    startTime: "",
    endTime: "",
  });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");
    setError("");

    if (form.endTime <= form.startTime) {
      setError("End time must be later than start time.");
      return;
    }

    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      await axios.post(`${API_URL}/space-bookings`, form, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMessage("Your space booking request was submitted.");
      setForm({ spaceId: "", date: "", startTime: "", endTime: "" });
    } catch (err) {
      setError(err.response?.data?.message || "Could not submit booking. Check the API endpoint.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main>
      <h1>Book a study space</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="spaceId">Space</label>
        <select id="spaceId" name="spaceId" value={form.spaceId}
          onChange={handleChange} required>
          <option value="">Choose a space</option>
          {SPACES.map((space) => (
            <option key={space.id} value={space.id}>{space.name}</option>
          ))}
        </select>

        <label htmlFor="date">Date</label>
        <input id="date" name="date" type="date" value={form.date}
          onChange={handleChange} min={new Date().toISOString().slice(0, 10)} required />

        <label htmlFor="startTime">Start time</label>
        <input id="startTime" name="startTime" type="time" value={form.startTime}
          onChange={handleChange} required />

        <label htmlFor="endTime">End time</label>
        <input id="endTime" name="endTime" type="time" value={form.endTime}
          onChange={handleChange} required />

        {error && <p role="alert">{error}</p>}
        {message && <p role="status">{message}</p>}
        <button type="submit" disabled={loading}>
          {loading ? "Submitting..." : "Submit booking"}
        </button>
      </form>
    </main>
  );
}
