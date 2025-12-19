import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../store";
import { updateProfile, logout } from "../store/authSlice";
import { useState, useEffect } from "react";

export default function Profile() {
  const { user } = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch<any>();

  const [form, setForm] = useState({
    username: "",
    email: "",
  });

  const [message, setMessage] = useState("");

  useEffect(() => {
    if (user) {
      setForm({
        username: user.username,
        email: user.email || "",
      });
    }
  }, [user]);

  if (!user) return <p>Chargement du profil...</p>;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");

    await dispatch(updateProfile(form));
    setMessage("Profil mis à jour avec succès");
  };

  return (
    <div style={styles.container}>
      <h2>Mon profil</h2>

      {message && <p style={{ color: "green" }}>{message}</p>}

      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          name="username"
          value={form.username}
          onChange={handleChange}
          placeholder="Nom d'utilisateur"
          style={styles.input}
        />

        <input
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email"
          style={styles.input}
        />

        <button type="submit" style={styles.button}>Mettre à jour</button>
      </form>

      <hr />

      <button style={styles.button} onClick={() => dispatch(logout()) }>
        Se déconnecter
      </button>
    </div>
  );
}


const styles = {
    container: {
      padding: "40px",
      maxWidth: "400px",
      margin: "0 auto",
    },
    form: {
      display: "flex",
      flexDirection: "column" as const, 
      gap: "12px",
    },
    input: {
      padding: "10px",
      fontSize: "14px",
      borderRadius: "4px",
      border: "1px solid #ccc",
    },
    button: {
      padding: "10px",
      backgroundColor: "#007bff",
      color: "white",
      border: "none",
      borderRadius: "4px",
      cursor: "pointer",
    },
    error: {
      color: "red",
    },
  };