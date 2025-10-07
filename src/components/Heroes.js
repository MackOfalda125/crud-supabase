import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getHeroes, deleteHero as delHero, addHero, updateHero, supabase } from "../services/supabaseClient";
import HeroModal from "./HeroModal";
import ConfirmModal from "./ConfirmModal";

export default function Heroes() {
  const [heroes, setHeroes] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editHero, setEditHero] = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [heroToDelete, setHeroToDelete] = useState(null);
  const navigate = useNavigate();

  // Fetch heroes from DB
  useEffect(() => {
    fetchHeroes();
  }, []);

  async function fetchHeroes() {
    const { data, error } = await getHeroes();
    if (error) console.error(error);
    else setHeroes(data);
  }

  async function deleteHero() {
    if (!heroToDelete) return;
    const { error } = await delHero(heroToDelete.heroid);
    if (error) console.error(error);
    else fetchHeroes();
    setShowConfirm(false);
    setHeroToDelete(null);
  }

  function handleAdd() {
    setEditHero(null);
    setShowModal(true);
  }

  function handleEdit(hero) {
    setEditHero(hero);
    setShowModal(true);
  }

  async function handleSave(form) {
    try {
      if (editHero) {
        // Update existing hero
        const { data, error} = await updateHero(editHero.heroid, form);
        if (error) throw error;
      } else {
        // Add new hero
        const { data, error } = await addHero(form);
        if (error) throw error;
      }
       setShowModal(false);
       fetchHeroes();

    } catch (error) {
      console.error("Error saving hero:", error.message || error);
    }
  }

  function handleLogout() {
    supabase.auth.signOut().then(() => {
      navigate("/");
    }).catch((error) => {
      console.error("Error signing out:", error.message || error);
    });
  }

  return (
    <div className="heroes-container">
      {/* Header */}
      <div className="heroes-header">
        <h2>Marvel Heroes</h2>
        <button className="add-btn" style={{width: "20%", padding: "0.5rem 1rem"}} onClick={handleAdd}>+ Add Hero</button>
      </div>

      {/* Table */}
      <table className="heroes-table">
        <thead>
          <tr>
            <th>Hero Name</th>
            <th>Real Name</th>
            <th>Role</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {heroes.length > 0 ? (
            heroes.map((hero) => (
              <tr key={hero.heroid}>
                <td>{hero.hero_name}</td>
                <td>{hero.real_name}</td>
                <td>{hero.role}</td>
                <td>
                  <button className="edit-btn" onClick={() => handleEdit(hero)}>Edit</button>
                  <button className="delete-btn" onClick={() => { setHeroToDelete(hero); setShowConfirm(true); }}>Delete</button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" style={{ textAlign: "center" }}>No heroes found</td>
            </tr>
          )}
        </tbody>
      </table>

      <div style={{ display: "flex", justifyContent: "flex-end", marginTop: "1rem" }}>
        <button
          className="delete-btn"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>


      <HeroModal
        show={showModal}
        onClose={() => { setShowModal(false); setEditHero(null); }}  
        onSave={handleSave}
        hero={editHero}  
      />

      <ConfirmModal
        show={showConfirm}
        onClose={() => { setShowConfirm(false); setHeroToDelete(null); }}
        onConfirm={deleteHero}
        message={`Are you sure you want to delete ${heroToDelete?.hero_name}?`}
      />

    </div>
  );
}
