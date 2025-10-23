import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function CardPage() {
  const { id } = useParams();
  const navigate = useNavigate(); // <-- for navigation after deletion
  const [card, setCard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editingAttr, setEditingAttr] = useState(null);
  const [editingMoveId, setEditingMoveId] = useState(null);
  const [tempValue, setTempValue] = useState("");

  // Fetch card by ID from backend
  const fetchCardById = async (cardId) => {
    try {
      const res = await fetch(`http://localhost:5001/cards/${cardId}`);
      if (!res.ok) throw new Error("Failed to fetch card");
      return await res.json();
    } catch (err) {
      console.error(err);
      return null;
    }
  };

  useEffect(() => {
    const loadCard = async () => {
      const data = await fetchCardById(id);
      setCard(data);
      setLoading(false);
    };
    loadCard();
  }, [id]);

  // Update card attribute
  const updateCardAttribute = async (attr, value) => {
    const res = await fetch(`http://localhost:5001/cards/${card.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ [attr]: value }),
    });
    if (!res.ok) throw new Error("Failed to update card");
    return await res.json();
  };

  // Delete the whole card
  const deleteCard = async () => {
    const confirmDelete = window.confirm("Are you sure you want to delete this card?");
    if (!confirmDelete) return;

    try {
      const res = await fetch(`http://localhost:5001/cards/${card.id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Failed to delete card");
      // After successful deletion, go back to main page
      navigate("/");
    } catch (err) {
      console.error(err);
      alert("Failed to delete card");
    }
  };

  // Move APIs
  const updateMove = async (moveId, newMove) => {
    await fetch(`http://localhost:5001/move`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...newMove, id: moveId, card_id: card.id }),
    });
  };

  const deleteMoveAPI = async (moveId) => {
    await fetch(`http://localhost:5001/move`, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: moveId }),
    });
  };

  const addMoveAPI = async (newMove) => {
    const res = await fetch(`http://localhost:5001/move`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...newMove, card_id: card.id }),
    });
    if (!res.ok) throw new Error("Failed to add move");
    return await res.json();
  };

  // Handlers
  const handleAttrEdit = (attr) => {
    setEditingAttr(attr);
    setTempValue(card[attr]);
  };

  const handleAttrSave = async () => {
    const updatedCard = await updateCardAttribute(editingAttr, tempValue);
    setCard({ ...card, ...updatedCard });
    setEditingAttr(null);
  };

  const handleMoveEdit = (move) => {
    setEditingMoveId(move.id);
    setTempValue(move.name);
  };

  const handleMoveSave = async (moveId) => {
    const move = card.moves.find((m) => m.id === moveId);
    const updatedMove = { ...move, name: tempValue };
    await updateMove(moveId, updatedMove);
    setCard({
      ...card,
      moves: card.moves.map((m) => (m.id === moveId ? updatedMove : m)),
    });
    setEditingMoveId(null);
  };

  const handleMoveDelete = async (moveId) => {
    if (card.moves.length <= 1) {
      alert("A card must have at least 1 move.");
      return;
    }
    await deleteMoveAPI(moveId);
    setCard({ ...card, moves: card.moves.filter((m) => m.id !== moveId) });
  };

  const handleAddMove = async () => {
    if (card.moves.length >= 3) {
      alert("Cannot have more than 3 moves.");
      return;
    }
    const newMove = { name: "New Move", damage: 10 }; // default
    const addedMove = await addMoveAPI(newMove);
    setCard({ ...card, moves: [...card.moves, addedMove] });
  };

  if (loading) return <p>Loading card...</p>;
  if (!card) return <p>Card not found!</p>;

  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "0 auto" }}>
      <h1>
        {editingAttr === "name" ? (
          <>
            <input
              value={tempValue}
              onChange={(e) => setTempValue(e.target.value)}
            />
            <button onClick={handleAttrSave}>Save</button>
            <button onClick={() => setEditingAttr(null)}>Cancel</button>
          </>
        ) : (
          <>
            {card.name} <button onClick={() => handleAttrEdit("name")}>Edit</button>
          </>
        )}
      </h1>

      <p>
        Type:{" "}
        {editingAttr === "type" ? (
          <>
            <input
              value={tempValue}
              onChange={(e) => setTempValue(e.target.value)}
            />
            <button onClick={handleAttrSave}>Save</button>
            <button onClick={() => setEditingAttr(null)}>Cancel</button>
          </>
        ) : (
          <>
            {card.type} <button onClick={() => handleAttrEdit("type")}>Edit</button>
          </>
        )}
      </p>

      <p>
        HP:{" "}
        {editingAttr === "hp" ? (
          <>
            <input
              type="number"
              value={tempValue}
              onChange={(e) => setTempValue(e.target.value)}
            />
            <button onClick={handleAttrSave}>Save</button>
            <button onClick={() => setEditingAttr(null)}>Cancel</button>
          </>
        ) : (
          <>
            {card.hp} <button onClick={() => handleAttrEdit("hp")}>Edit</button>
          </>
        )}
      </p>

      <h2>Moves</h2>
      <ul style={{ listStyleType: "none", padding: 0 }}>
        {card.moves.map((move) => (
          <li
            key={move.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "8px 0",
              borderBottom: "1px solid #ddd",
            }}
          >
            {editingMoveId === move.id ? (
              <>
                <input
                  value={tempValue}
                  onChange={(e) => setTempValue(e.target.value)}
                />
                <button onClick={() => handleMoveSave(move.id)}>Save</button>
                <button onClick={() => setEditingMoveId(null)}>Cancel</button>
              </>
            ) : (
              <>
                <span>
                  {move.name} - Damage: {move.damage}
                </span>
                <span>
                  <button onClick={() => handleMoveEdit(move)}>Edit</button>
                  <button
                    onClick={() => handleMoveDelete(move.id)}
                    disabled={card.moves.length <= 1}
                    style={{
                      color: card.moves.length <= 1 ? "gray" : "red",
                      marginLeft: "5px",
                    }}
                  >
                    Delete
                  </button>
                </span>
              </>
            )}
          </li>
        ))}
      </ul>

      <button
        onClick={handleAddMove}
        disabled={card.moves.length >= 3}
        style={{ marginTop: "10px", marginRight: "10px" }}
      >
        + Add Move
      </button>

      {/* DELETE CARD BUTTON */}
      <button
        onClick={deleteCard}
        style={{
          marginTop: "10px",
          backgroundColor: "red",
          color: "white",
          border: "none",
          padding: "8px 12px",
          borderRadius: "6px",
          cursor: "pointer",
        }}
      >
        Delete Card
      </button>
    </div>
  );
}

export default CardPage;
