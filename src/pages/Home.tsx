import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import type { RootState } from "../store";

export default function Home() {
  const { isAuthenticated, user } = useSelector(
    (state: RootState) => state.auth
  );

  return (
    <div style={styles.container}>
      {/* HERO */}
      <section style={styles.hero}>
        <h1>CanWin Metadata Explorer</h1>
        <p style={styles.subtitle}>
          Plateforme de moissonnage et d’exploration de métadonnées scientifiques
        </p>

        {isAuthenticated ? (
          <p>
            Bienvenue <strong>{user?.username}</strong> 
          </p>
        ) : (
          <div style={styles.buttons}>
            <Link to="/login" style={styles.buttonPrimary}>
              Se connecter
            </Link>
            <Link to="/register" style={styles.buttonSecondary}>
              Créer un compte
            </Link>
          </div>
        )}
      </section>

      {/* PROJECT DESCRIPTION */}
      <section style={styles.section}>
        <h2>À propos du projet</h2>
        <p>
          Cette application a été développée dans le cadre du cours{" "}
          <strong>INF37407</strong>. Elle permet de moissonner, stocker et
          exposer des métadonnées issues du catalogue <strong>CanWin</strong>,
          basé sur CKAN.
        </p>
        <p>
          Les données sont récupérées via une API REST sécurisée, stockées dans
          une base de données MySQL, puis exposées à travers une interface web
          moderne.
        </p>
      </section>

      {/* FEATURES */}
      <section style={styles.section}>
        <h2>Fonctionnalités principales</h2>
        <ul>
          <li>🔐 Authentification sécurisée par token</li>
          <li>📦 Consultation des jeux de données CanWin</li>
          <li>🔎 Recherche et filtrage dynamique</li>
          <li>📄 Détails complets des datasets</li>
          <li>👤 Gestion du profil utilisateur</li>
        </ul>
      </section>

      {/* CTA */}
      <section style={styles.cta}>
        <h2>Explorer les données</h2>
        <p>
          Accédez à l’ensemble des jeux de données moissonnés depuis CanWin.
        </p>

        {isAuthenticated ? (
          <Link to="/datasets" style={styles.buttonPrimary}>
            Voir les datasets
          </Link>
        ) : (
          <Link to="/login" style={styles.buttonPrimary}>
            Se connecter pour continuer
          </Link>
        )}
      </section>

      {/* FOOTER */}
      <footer style={styles.footer}>
        <p>
          Projet INF37407 – Université du Québec <br />
          Données issues de CanWin (CKAN)
        </p>
      </footer>
    </div>
  );
}

const styles = {
  container: {
    fontFamily: "Arial, sans-serif",
  },
  hero: {
    padding: "60px 20px",
    textAlign: "center" as const,
    background: "#f5f7fa",
  },
  subtitle: {
    fontSize: "18px",
    color: "#555",
  },
  buttons: {
    display: "flex",
    justifyContent: "center",
    gap: "15px",
    marginTop: "20px",
  },
  buttonPrimary: {
    padding: "10px 20px",
    background: "#007bff",
    color: "white",
    textDecoration: "none",
    borderRadius: "5px",
  },
  buttonSecondary: {
    padding: "10px 20px",
    background: "#6c757d",
    color: "white",
    textDecoration: "none",
    borderRadius: "5px",
  },
  section: {
    padding: "40px 20px",
    maxWidth: "800px",
    margin: "0 auto",
  },
  cta: {
    padding: "40px 20px",
    textAlign: "center" as const,
    background: "#eef3f9",
  },
  footer: {
    padding: "20px",
    textAlign: "center" as const,
    fontSize: "14px",
    color: "#777",
  },
};
