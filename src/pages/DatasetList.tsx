import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchDatasets } from "../store/datasetSlice";
import type { RootState } from "../store";
import { Link } from "react-router-dom";

export default function DatasetList() {
  const dispatch = useDispatch<any>();
  const { data, loading, error } = useSelector(
    (state: RootState) => state.datasets
  );

  const [search, setSearch] = useState("");

  useEffect(() => {
    dispatch(fetchDatasets(search));
  }, [dispatch, search]);

  return (
    <div style={styles.container}>
      <h2>Jeux de données CanWin</h2>

      <input
        type="text"
        placeholder="Rechercher (titre, organisation, description)…"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={styles.search}
      />

      {loading && <p>Chargement…</p>}
      {error && <p style={styles.error}>{error}</p>}

      <div style={styles.list}>
        {data.map((dataset) => (
          <div key={dataset.id} style={styles.card}>
            <Link to={`/datasets/${dataset.id}`}>
              <h3>{dataset.title}</h3>
            </Link>


            <p>{dataset.description || "Aucune description"}</p>

            {/* ORGANIZATION */}
            {dataset.organization && (
              <p style={styles.org}>
                Organisation : <strong>{dataset.organization.title}</strong>
              </p>
            )}

            {/* TAGS */}
            {dataset.tags.length > 0 && (
              <div style={styles.tags}>
                {dataset.tags.map((tag) => (
                  <span key={tag.id} style={styles.tag}>
                    {tag.name}
                  </span>
                ))}
              </div>
            )}

            {/* RESSOURCES */}
            {dataset.ressources.length > 0 && (
              <div style={styles.resources}>
                <strong>Ressources :</strong>
                <ul>
                  {dataset.ressources.map((res) => (
                    <li key={res.id}>
                      {res.name}
                      {res.format && ` (${res.format})`}
                      {res.url && (
                        <>
                          {" "}
                          –{" "}
                          <a href={res.url} target="_blank">
                            lien
                          </a>
                        </>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <small>
              Source : {dataset.source} <br />
              Mis à jour :{" "}
              {new Date(dataset.updated_at).toLocaleDateString()}
            </small>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
    container: {
      padding: "20px",
    },
    search: {
      marginBottom: "15px",
      padding: "8px",
      width: "350px",
    },
    list: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(350px, 1fr))",
      gap: "15px",
    },
    card: {
      border: "1px solid #ddd",
      padding: "15px",
      borderRadius: "6px",
      background: "#fafafa",
    },
    org: {
      fontStyle: "italic",
      marginBottom: "8px",
    },
    tags: {
      display: "flex",
      gap: "6px",
      flexWrap: "wrap" as const,
      marginBottom: "8px",
    },
    tag: {
      background: "#e0e0e0",
      padding: "3px 8px",
      borderRadius: "4px",
      fontSize: "12px",
    },
    resources: {
      marginTop: "10px",
    },
    error: {
      color: "red",
    },
  };
  