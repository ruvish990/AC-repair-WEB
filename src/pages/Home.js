import { useEffect, useState } from "react";
import "./Home.css"; // Import CSS

export default function Home() {
  const [services, setServices] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/services")
      .then((res) => res.json())
      .then((data) => setServices(data))
      .catch((err) => console.error("Error fetching services:", err));
  }, []);

  // Map service names to fixed images in public/images folder
  const serviceImages = {
    "AC Installation": "/images/ac_installation.jpg",
    "AC Repair": "/images/ac_repair.jpg",
    "AC Cleaning": "/images/ac_cleaning.jpg",
    "Update AC Software": "/images/ac_software.jpg",
    "Gas Refill": "/images/ac_gas.jpg"
  };

  return (
    <div className="home-container">
      <h1 className="title">Welcome to CoolAir AC Repair</h1>
      <p className="subtitle">We provide the best AC repair & maintenance services.</p>

      <h2 className="section-title">Our Services</h2>

      {services.length === 0 ? (
        <p className="loading">Loading services...</p>
      ) : (
        <div className="services-grid">
          {services.map((s) => (
            <div key={s.id} className="service-card">
              <img
                src={serviceImages[s.name] || "/images/default_ac.jpg"}
                alt={s.name}
                className="service-img"
              />
              <h3 className="service-name">{s.name}</h3>
              <p className="service-price">${Number(s.price).toFixed(2)}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
