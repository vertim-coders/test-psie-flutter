// src/pages/Jobs.jsx
import { useEffect, useState, useContext } from "react";
import { api } from "../api";
import { AuthContext } from "../context/AuthContext";
import { toast } from "react-toastify";
import { UserGroupIcon, PaperAirplaneIcon } from "@heroicons/react/24/solid";

export default function Jobs() {
  const { token } = useContext(AuthContext);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await api.get("/jobs", {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        });
        const jobsData = Array.isArray(res.data) ? res.data : res.data.data || [];
        setJobs(jobsData);
      } catch (err) {
        console.error(err);
        setError("Impossible de charger les offres d'emploi.");
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, [token]);

  const handleApply = (jobId) => {
    if (!token) {
      toast.error("Vous devez être connecté pour postuler !", {
        autoClose: 7000,
      });
      return;
    }
    // ici tu pourrais rediriger vers le formulaire de candidature ou modal
    toast.success("Redirection vers le formulaire de candidature...", {
      autoClose: 3000,
    });
  };

  if (loading) return <p className="text-center mt-10">Chargement...</p>;
  if (error) return <p className="text-center mt-10 text-red-500">{error}</p>;

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">Offres d'emploi</h1>

      {jobs.length === 0 && (
        <p className="text-center text-gray-500">Aucune offre disponible pour le moment.</p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {jobs.map((job) => (
          <div
            key={job.id}
            className="border rounded-lg p-4 shadow hover:shadow-lg transition duration-200 flex flex-col justify-between"
          >
            <div>
              <h2 className="text-xl font-semibold mb-2">{job.title}</h2>
              <p className="text-gray-600 mb-1">
                <span className="font-semibold">Entreprise:</span> {job.company}
              </p>
              {job.location && (
                <p className="text-gray-600 mb-1">
                  <span className="font-semibold">Lieu:</span> {job.location}
                </p>
              )}
              {job.salary_min && job.salary_max && (
                <p className="text-gray-600 mb-2">
                  <span className="font-semibold">Salaire:</span> {job.salary_min} - {job.salary_max} €
                </p>
              )}
              <p className="text-gray-700 mb-4">{job.description}</p>
            </div>

            <div className="flex justify-between items-center mt-2">
              <button
                onClick={() => handleApply(job.id)}
                className="flex items-center gap-2 px-4 py-2 bg-emerald-500 text-white rounded-md hover:bg-emerald-600 transition"
              >
                <PaperAirplaneIcon className="w-5 h-5" />
                Postuler
              </button>

              <div className="flex items-center gap-1 text-gray-600">
                <UserGroupIcon className="w-5 h-5" />
                <span>{job.applications_count || 0}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
