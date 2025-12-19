import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../store";
import { fetchDatasets } from "../store/datasetSlice";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";


import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

export default function Statistics() {
  const dispatch = useDispatch<AppDispatch>();

  const { data: datasets, loading } = useSelector(
    (state: RootState) => state.datasets
  );

  // Charger les datasets au montage
  useEffect(() => {
    dispatch(fetchDatasets(undefined));
  }, [dispatch]);

  // Regrouper par organisation
  const stats = Object.values(
    datasets.reduce((acc: any, dataset) => {
      const orgName =
        dataset.organization?.title || "Organisation inconnue";

      if (!acc[orgName]) {
        acc[orgName] = { organization: orgName, count: 0 };
      }
      acc[orgName].count += 1;
      return acc;
    }, {})
  );

  // 🔹 Regrouper les tags
const tagStats = Object.values(
    datasets.reduce((acc: any, dataset) => {
      dataset.tags?.forEach((tag: any) => {
        if (!acc[tag.name]) {
          acc[tag.name] = { tag: tag.name, count: 0 };
        }
        acc[tag.name].count += 1;
      });
      return acc;
    }, {})
  )
    //  Trier par fréquence
    .sort((a: any, b: any) => b.count - a.count)
    //  Limiter aux 10 tags les plus fréquents
    .slice(0, 10);
  

  if (loading) {
    return <p>Chargement des statistiques…</p>;
  }

  return (
    <div id="stats-to-pdf" style={{ padding: "20px" }}>
      <h2>Statistiques des jeux de données</h2>
  
      {stats.length === 0 ? (
        <p>Aucune donnée disponible pour les statistiques.</p>
      ) : (
        <>
        <button
        onClick={exportToPDF}
        style={{
            marginBottom: "20px",
            padding: "10px 20px",
            background: "#4f46e5",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
        }}
        >
        Télécharger les graphiques en PDF
        </button>

          {/*  Graphique par organisation */}
          <div style={cardStyle}>
          <h3 style={titleStyle}>Datasets par organisation</h3>
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={stats}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="organization" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#007bff" />
            </BarChart>
          </ResponsiveContainer>
          </div>
          
  
          {/* Graphique des tags */}
          <div style={cardStyle}>
          <h3 style={titleStyle}>
            Top 10 des tags les plus fréquents
          </h3>
  
          {tagStats.length === 0 ? (
            <p>Aucun tag disponible.</p>
          ) : (
            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={tagStats}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="tag" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="#28a745" />
              </BarChart>
            </ResponsiveContainer>
          )}
          </div>
          
        </>
      )}
    </div>
  );
  
}

const exportToPDF = async () => {
    const element = document.getElementById("stats-to-pdf");
    if (!element) return;
  
    const canvas = await html2canvas(element, {
      scale: 2, // meilleure qualité
    });
  
    const imgData = canvas.toDataURL("image/png");
  
    const pdf = new jsPDF("p", "mm", "a4");
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
  
    pdf.addImage(imgData, "PNG", 0, 10, pdfWidth, pdfHeight);
    pdf.save("statistiques_canwin.pdf");
  };
  


const cardStyle: React.CSSProperties = {
    background: "#ffffff",
    borderRadius: "10px",
    padding: "20px",
    marginBottom: "30px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
  };
  
  const titleStyle: React.CSSProperties = {
    marginBottom: "10px",
    color: "#333",
  };
  