import { useEffect, useState } from "react";

export default function AdminDashboard() {
  const [services, setServices] = useState([]);
  const [form, setForm] = useState({ name: "", price: "" });

  // Fetch services
  useEffect(() => {
    fetch("http://localhost:5000/api/services")
      .then(res => res.json())
      .then(data => setServices(data))
      .catch(err => console.error("❌ Error fetching services:", err));
  }, []);

  // Add new service
  const handleAddService = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/api/services", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      const data = await res.json();
      if (res.ok) {
        alert("✅ Service added!");
        setServices([...services, data]);
        setForm({ name: "", price: "" });
      } else {
        alert("❌ " + data.error + "\nDetails: " + (data.details || ""));
      }
    } catch (err) {
      console.error("❌ Error:", err);
      alert("Server error: " + err.message);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>⚙️ Admin Dashboard</h1>

      <h2>Add Service</h2>
      <form onSubmit={handleAddService}>
        <input
          type="text"
          placeholder="Service Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <input
          type="number"
          step="0.01"
          placeholder="Price"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
          required
        />
        <button type="submit">Add</button>
      </form>

      <h2>Services</h2>
      <ul>
        {services.map(s => (
          <li key={s.id}>{s.name} - ${s.price}</li>
        ))}
      </ul>
    </div>
  );
}
