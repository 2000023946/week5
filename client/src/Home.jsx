import React, { useState, useEffect } from "react";
import Card from "./Card";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  const [cards, setCards] = useState([]);

    // Fetch all cards from backend on mount
  useEffect(() => {
    const fetchCards = async () => {
      try {
        const response = await fetch("http://localhost:5001/cards");
        if (!response.ok) throw new Error("Failed to fetch cards");
        const data = await response.json();
        setCards(data);
      } catch (error) {
        console.error("Error fetching cards:", error);
        alert("Failed to load cards. Please check the server.");
      }
    };

    fetchCards();
  }, []);

  const [showForm, setShowForm] = useState(false);
  const [newCard, setNewCard] = useState({
    name: "",
    type: "",
    hp: "",
    moves: [{ name: "", damage: "" }],
  });

  // Handle input changes for card info
  const handleCardChange = (e) => {
    const { name, value } = e.target;
    setNewCard({ ...newCard, [name]: value });
  };

  // Handle input changes for moves
  const handleMoveChange = (index, e) => {
    const { name, value } = e.target;
    const updatedMoves = [...newCard.moves];
    updatedMoves[index][name] = value;
    setNewCard({ ...newCard, moves: updatedMoves });
  };

  // Add a new move field
  const addMoveField = () => {
    setNewCard({ ...newCard, moves: [...newCard.moves, { name: "", damage: "" }] });
  };


    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            // Prepare the card data
            const cardToAdd = {
            ...newCard,
            hp: Number(newCard.hp),
            moves: newCard.moves.map((m) => ({
                name: m.name,
                damage: Number(m.damage),
            })),
            };

            console.log(cardToAdd)

            // Send POST request to your server
            const response = await fetch("http://localhost:5001/cards", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(cardToAdd),
            });

            if (!response.ok) {
            throw new Error("Failed to add card");
            }

            const savedCard = await response.json();

            // Update local state with the card returned from the server
            setCards([savedCard, ...cards]);

            // Reset the form
            setNewCard({ name: "", type: "", hp: "", moves: [{ name: "", damage: "" }] });
            setShowForm(false);

        } catch (error) {
            console.error("Error adding card:", error);
            alert("Failed to add card. Please try again.");
        }
    };


//   // Submit new card
//   const handleSubmit = (e) => {
//     e.preventDefault();
//     // Convert HP and move damages to numbers
//     const cardToAdd = {
//       ...newCard,
//       hp: Number(newCard.hp),
//       moves: newCard.moves.map(m => ({ name: m.name, damage: Number(m.damage) })),
//     };
//     setCards([cardToAdd, ...cards]);
//     setNewCard({ name: "", type: "", hp: "", moves: [{ name: "", damage: "" }] });
//     setShowForm(false);
//   };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "20px" }}>
        <h1>All Cards</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          style={{
            padding: "10px 20px",
            backgroundColor: "#4e54c8",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          + Add New Card
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          style={{
            marginBottom: "20px",
            padding: "20px",
            border: "1px solid #ddd",
            borderRadius: "8px",
          }}
        >
          <div style={{ marginBottom: "10px" }}>
            <input
              type="text"
              name="name"
              placeholder="Card Name"
              value={newCard.name}
              onChange={handleCardChange}
              required
              style={{ marginRight: "10px" }}
            />
            <input
              type="text"
              name="type"
              placeholder="Card Type"
              value={newCard.type}
              onChange={handleCardChange}
              required
              style={{ marginRight: "10px" }}
            />
            <input
              type="number"
              name="hp"
              placeholder="HP"
              value={newCard.hp}
              onChange={handleCardChange}
              required
            />
          </div>

          <h4>Moves:</h4>
          {newCard.moves.map((move, index) => (
            <div key={index} style={{ marginBottom: "10px" }}>
              <input
                type="text"
                name="name"
                placeholder="Move Name"
                value={move.name}
                onChange={(e) => handleMoveChange(index, e)}
                required
                style={{ marginRight: "10px" }}
              />
              <input
                type="number"
                name="damage"
                placeholder="Damage"
                value={move.damage}
                onChange={(e) => handleMoveChange(index, e)}
                required
              />
            </div>
          ))}

          <button
            type="button"
            onClick={addMoveField}
            style={{ marginRight: "10px" }}
          >
            + Add Move
          </button>
          <button type="submit" style={{ backgroundColor: "#4e54c8", color: "white", border: "none", padding: "6px 12px", borderRadius: "6px" }}>
            Save Card
          </button>
        </form>
      )}

      {cards.length === 0 ? (
        <p>No cards</p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "20px",
          }}
        >
          {cards.map((card, index) => (
            <Card
              key={card.id}
              name={card.name}
              type={card.type}
              hp={card.hp}
              moves={card.moves}
              id={card.id}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;
