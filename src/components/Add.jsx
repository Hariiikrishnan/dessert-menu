import React, { useState } from "react";
import axios from "axios";

function Add() {
  const [msg, setMsg] = useState(null);
  const [recipe, setRecipe] = useState({
    id: "",
    dessertName: "",
    qty: "",
    toppings: "",
  });

  const handlePost = async () => {
    try {
      const resp = await axios.post("https://dessert-be.onrender.com/recipes", recipe);
      setMsg(resp.data.msg);
    } catch (e) {
      setMsg("Error: " + e.message);
      console.error(e);
    }
  };

  const styles = {
    container: {
      background: "#f4f7fa",
      height: "75vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    },
    card: {
      background: "#fff",
      padding: "40px",
      borderRadius: "12px",
      boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
      width: "400px",
      textAlign: "center",
    },
    input: {
      width: "90%",
      margin: "8px 0",
      padding: "10px",
      border: "1px solid #ccc",
      borderRadius: "8px",
    },
    button: {
      marginTop: "15px",
      padding: "10px 20px",
      border: "none",
      borderRadius: "8px",
      background: "#007bff",
      color: "#fff",
      fontWeight: "bold",
      cursor: "pointer",
    },
    msg: { marginTop: "15px", color: "#333" },
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={{ color: "#007bff" }}>Add New recipe</h1>
        <input
          type="number"
          style={styles.input}
          placeholder="Recipe ID"
          value={recipe.id}
          onChange={(e) => setRecipe({ ...recipe, id: e.target.value })}
        />
        <input
          type="text"
          style={styles.input}
          placeholder="Recipe Name"
          value={recipe.dessertName}
          onChange={(e) => setRecipe({ ...recipe, dessertName: e.target.value })}
        />
        <input
          type="number"
          style={styles.input}
          placeholder="Quantity"
          value={recipe.qty}
          onChange={(e) => setRecipe({ ...recipe, qty: e.target.value })}
        />
        <input
          type="text"
          style={styles.input}
          placeholder="Toppings"
          value={recipe.toppings}
          onChange={(e) => setRecipe({ ...recipe, toppings: e.target.value })}
        />
        <button style={styles.button} onClick={handlePost}>
          ➕ Add recipe
        </button>
        {msg && <p style={styles.msg}>{msg}</p>}
      </div>
    </div>
  );
}

export default Add;
