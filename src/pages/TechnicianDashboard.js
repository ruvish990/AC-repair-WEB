import { useEffect, useState } from "react";

export default function TechnicianDashboard() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    const role = localStorage.getItem("role");
    const userId = localStorage.getItem("id");

    const fetchAppointments = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/appointments", {
          headers: { "x-role": role, "x-userid": userId }
        });

        const data = await res.json();
        setJobs(data);
      } catch (err) {
        console.error("Error fetching appointments:", err);
      }
    };

    fetchAppointments();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>Technician Dashboard</h1>
      <h2>My Assigned Jobs</h2>

      {jobs.length === 0 ? (
        <p>No assigned jobs.</p>
      ) : (
        <table border="1" cellPadding="10" style={{ borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th>Appointment ID</th>
              <th>Service ID</th>
              <th>Customer ID</th>
              <th>Date & Time</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {jobs.map((job) => (
              <tr key={job.id}>
                <td>{job.id}</td>
                <td>{job.service_id}</td>
                <td>{job.customer_id}</td>
                <td>{new Date(job.time).toLocaleString()}</td>
                <td>{job.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
