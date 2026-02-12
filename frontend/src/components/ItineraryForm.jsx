import { useState } from "react";
import { generateItinerary } from "../api/api";

export default function ItineraryForm({ setResult }) {
  const [form, setForm] = useState({
    userName: "",
    source: "",
    destination: "",
    startDate: "",
    endDate: "",
    budget: "",
    interests: "",
    days: "",
    language: "English"
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await generateItinerary(form);
    setResult(res.itinerary);
  };

  return (
    <form onSubmit={handleSubmit} className="form-container">

      <input name="userName" placeholder="Your Name" onChange={handleChange} required />

      <input name="source" placeholder="Source City" onChange={handleChange} required />

      <input name="destination" placeholder="Destination" onChange={handleChange} required />

      <input type="date" name="startDate" onChange={handleChange} required />

      <input type="date" name="endDate" onChange={handleChange} required />

      <input name="days" placeholder="Number of Days" type="number" onChange={handleChange} required />

      <input name="budget" placeholder="Budget (₹)" type="number" onChange={handleChange} required />

      <input name="interests" placeholder="Interests (beaches, temples…)" onChange={handleChange} required />

      <select name="language" onChange={handleChange}>
        <option>English</option>
        <option>Hindi</option>
        <option>Telugu</option>
        <option>Tamil</option>
        <option>French</option>
      </select>

      <button type="submit">Generate Itinerary</button>

    </form>
  );
}
