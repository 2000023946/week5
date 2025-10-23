import React from "react";
import { useNavigate } from "react-router-dom";

function Card({ name, type, hp, moves, id }) {
    const navigate = useNavigate();

    const handleLink = e => {
        console.log('go to', e.currentTarget.dataset.id);
        navigate(`/card/${e.currentTarget.dataset.id}`);
    }

    return (
        <div onClick={handleLink} data-id={id}
            style={{
                padding: "20px",
                border: "1px solid #ddd",
                borderRadius: "8px",
                boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
                textAlign: "center",
                cursor: "pointer"
            }}
        >
            <h2>{name}</h2>
            <p>Type: {type}</p>
            <p>HP: {hp}</p>
            <h3>Moves:</h3>
            {moves && moves.length > 0 ? (
                <ul style={{ listStyleType: "none", padding: 0 }}>
                    {moves.map((move, index) => (
                        <li key={index}>
                            {move.name} - Damage: {move.damage}
                        </li>
                    ))}
                </ul>
            ) : (
                <p>No moves</p>
            )}
        </div>
    );
}

export default Card;
