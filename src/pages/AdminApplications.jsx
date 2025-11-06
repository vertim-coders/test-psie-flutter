// src/pages/AdminApplications.jsx
import { useContext, useState, useEffect } from "react";
import { useParams, Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { api } from "../api";
import { toast } from "react-toastify";

export default function AdminApplications() {
   const baseUrl = "http://127.0.0.1:8000";
  const { user, token } = useContext(AuthContext);
  const { jobId } = useParams();

  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  // 🔹 Fetch des candidatures
  useEffect(() => {
    const fetchApplications = async () => {
      if (!token) return;

      try {
        setLoading(true);
        const res = await api.get(`/jobs/${jobId}/applications`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        // Vérifie différents formats possibles
        let apps = [];
        if (Array.isArray(res.data)) apps = res.data;
        else if (Array.isArray(res.data.data)) apps = res.data.data;
        else if (Array.isArray(res.data.applications)) apps = res.data.applications;

        setApplications(apps);
      } catch (err) {
        console.error(err);
        toast.error("Impossible de charger les candidatures.");
      } finally {
        setLoading(false);
      }
    };

    fetchApplications();
  }, [jobId, token]);

  // 🔹 Redirection si pas admin
  if (!user || user.role !== "admin") {
    return <Navigate to="/" replace />;
  }

  // 🔹 Gestion du changement de statut
const handleStatusChange = async (appId, newStatus) => {
  try {
    const res = await api.patch(`/applications/${appId}`, 
      { status: newStatus }, 
      { headers: { Authorization: `Bearer ${token}` } }
    );

    // Met à jour localement le statut dans le state
    setApplications(prev =>
      prev.map(app => app.id === appId ? { ...app, status: res.data.application.status } : app)
    );

    toast.success(res.data.message || "Statut mis à jour !");
  } catch (err) {
    console.error(err.response?.data || err);
    toast.error("Erreur lors de la mise à jour du statut.");
  }
};


  if (loading) return <p className="text-center mt-10">Chargement...</p>;

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">Candidatures</h1>

      {applications.length === 0 ? (
        <p className="text-center text-gray-500">Aucune candidature pour cette offre.</p>
      ) : (
        <ul className="space-y-4">
          {applications.map(app => (
            <li key={app.id} className="border p-4 rounded-md flex justify-between items-center">
              <div>
                <p className="font-semibold">{app.user?.name || "Nom inconnu"}</p>
                <p className="text-gray-600">
                  CV: {app.cv_url ? <a
                    href={`${baseUrl}${app.cv_url}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-500 hover:underline mt-2 block"
                    >
                    Voir le CV
                    </a> : "Non disponible"}
                </p>
                <p className="text-gray-600">Status: {app.status}</p>
              </div>
              <div className="flex flex-col gap-2">
                <select
                  value={app.status}
                  onChange={(e) => handleStatusChange(app.id, e.target.value)}
                  className="border p-1 rounded-md"
                >
                  <option value="submitted">Submitted</option>
                  <option value="reviewed">Reviewed</option>
                  <option value="rejected">Rejected</option>
                </select>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
