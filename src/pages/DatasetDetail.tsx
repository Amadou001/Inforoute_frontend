import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchDatasetById } from "../store/datasetSlice";
import type { RootState } from "../store";

export default function DatasetDetail() {
  const { id } = useParams();
  const dispatch = useDispatch<any>();

  const { selected, loading, error } = useSelector(
    (state: RootState) => state.datasets
  );

  useEffect(() => {
    if (id) {
      dispatch(fetchDatasetById(Number(id)));
    }
  }, [dispatch, id]);

  if (loading) return <p>Chargement…</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;
  if (!selected) return <p>Aucun dataset</p>;

  return (
    <div style={{ padding: "20px" }}>
      <Link to="/datasets">← Retour</Link>

      <h2>{selected.title}</h2>
      <p>{selected.description || "Aucune description"}</p>

      <hr />

      <p>
        <strong>Source :</strong> {selected.source}
      </p>
      <p>
        <strong>Email auteur :</strong>{" "}
        {selected.author_email || "N/A"}
      </p>

      {selected.organization && (
        <>
          <h3>Organisation</h3>
          <p>
            <strong>{selected.organization.title}</strong>
          </p>
          <p>{selected.organization.description}</p>
        </>
      )}

      {selected.tags.length > 0 && (
        <>
          <h3>Tags</h3>
          <ul>
            {selected.tags.map((tag) => (
              <li key={tag.id}>{tag.name}</li>
            ))}
          </ul>
        </>
      )}

      {selected.ressources.length > 0 && (
        <>
          <h3>Ressources</h3>
          <ul>
            {selected.ressources.map((res) => (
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
        </>
      )}

      <small>
        Créé le :{" "}
        {new Date(selected.created_at).toLocaleDateString()}
        <br />
        Mis à jour le :{" "}
        {new Date(selected.updated_at).toLocaleDateString()}
      </small>
    </div>
  );
}
