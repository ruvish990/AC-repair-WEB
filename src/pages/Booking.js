import { useState } from "react";

export default function Booking() {
  const [form, setForm] = useState({ name: "", phone: "", service: "", date: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Booking Confirmed for ${form.name}, Service: ${form.service}`);
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Book a Service</h1>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Your Name"
          value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })}
        /><br /><br />

        <input
          placeholder="Phone Number"
          value={form.phone}
          onChange={e => setForm({ ...form, phone: e.target.value })}
        /><br /><br />

        <select
          value={form.service}
          onChange={e => setForm({ ...form, service: e.target.value })}
        >
          <option value="">Select Service</option>
          <option>AC Installation</option>
          <option>AC Repair</option>
          <option>AC Cleaning</option>
        </select><br /><br />

        <input
          type="datetime-local"
          value={form.date}
          onChange={e => setForm({ ...form, date: e.target.value })}
        /><br /><br />

        <button type="submit">Book Now</button>
      </form>
    </div>
  );
}
