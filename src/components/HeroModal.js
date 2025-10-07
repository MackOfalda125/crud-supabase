import { useState, useEffect } from "react";

export default function HeroModal({ show, onClose, onSave, hero }) {
  const [form, setForm] = useState({ hero_name: "", real_name: "", role: "Vanguard" });

  // Populate form if editing
  useEffect(() => {
    if (hero) { 
      setForm({ hero_name: hero.hero_name, real_name: hero.real_name, role: hero.role });
    } else {
      setForm({ hero_name: "", real_name: "", role: "Vanguard" });
    }
  }, [hero]);

  if (!show) return null; // don’t render if not shown

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(form);   // pass form back to parent
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h3>{hero ? "Edit Hero" : "Add Hero"}</h3>
        <form onSubmit={handleSubmit}>
          <input
            name="hero_name"
            placeholder="Hero Name"
            value={form.hero_name}
            onChange={handleChange}
            required
          />
          <input
            name="real_name"
            placeholder="Real Name"
            value={form.real_name}
            onChange={handleChange}
            required
          />
          <select name="role" value={form.role} onChange={handleChange}>
            <option value="Vanguard">Vanguard</option>
            <option value="Duelist">Duelist</option>
            <option value="Strategist">Strategist</option>
          </select>
          <div className="modal-buttons">
            <button type="submit">{hero ? "Update" : "Add"}</button>
            <button type="button" onClick={onClose}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}
