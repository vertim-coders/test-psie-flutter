// src/pages/Applications.jsx
import { useEffect, useState, useContext } from "react";
import { api } from "../api";
import { AuthContext } from "../context/AuthContext";
import { toast } from "react-toastify";

export default function Applications() {
    const baseUrl = "http://127.0.0.1:8000";
  const { token } = useContext(AuthContext);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!token) {
      setLoading(false);
      setError("Vous devez être connecté pour voir vos candidatures.");
      return;
    }

    const fetchApplications = async () => {
      try {
        setLoading(true);
        const res = await api.get("/me/applications", {
          headers: { Authorization: `Bearer ${token}` },
        });

        setApplications(res.data.applications || []);
      } catch (err) {
        console.error(err);
        toast.error("Impossible de charger vos candidatures.");
        setError("Impossible de charger vos candidatures.");
      } finally {
        setLoading(false);
      }
    };

    fetchApplications();
  }, [token]);

  if (loading) {
    return <p className="text-center mt-10 text-gray-600">Chargement...</p>;
  }

  if (error) {
    return <p className="text-center mt-10 text-red-500">{error}</p>;
  }

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">Mes candidatures</h1>

      {applications.length === 0 ? (
        <p className="text-center text-gray-500">
          Vous n’avez pas encore postulé à une offre.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {applications.map((app) => (
            <div
              key={app.id}
              className="border rounded-lg p-4 shadow hover:shadow-lg transition duration-200"
            >
              <h2 className="text-xl font-semibold mb-2">
                {app.job?.title || "Offre supprimée"}
              </h2>
              <p className="text-gray-600 mb-1">
                <span className="font-semibold">Entreprise:</span>{" "}
                {app.job?.company || "N/A"}
              </p>
              {app.job?.location && (
                <p className="text-gray-600 mb-1">
                  <span className="font-semibold">Lieu:</span> {app.job.location}
                </p>
              )}
              <p className="text-gray-600 mb-1">
                <span className="font-semibold">Statut:</span>{" "}
                <span
                  className={`font-semibold ${
                    app.status === "submitted"
                      ? "text-blue-500"
                      : app.status === "accepted"
                      ? "text-green-500"
                      : app.status === "rejected"
                      ? "text-red-500"
                      : "text-gray-500"
                  }`}
                >
                  {app.status}
                </span>
              </p>
              {app.cover_letter && (
                <p className="text-gray-700 mt-2">
                  <span className="font-semibold">Motivation:</span> {app.cover_letter}
                </p>
              )}
              {app.cv_url && (

<a
  href={`${baseUrl}${app.cv_url}`}
  target="_blank"
  rel="noopener noreferrer"
  className="text-emerald-500 hover:underline mt-2 block"
>
  Voir le CV
</a>

              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
