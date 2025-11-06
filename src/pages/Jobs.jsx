// src/pages/Jobs.jsx
import { useEffect, useState, useContext } from "react";
import { api } from "../api";
import { AuthContext } from "../context/AuthContext";
import { toast } from "react-toastify";
import { UserGroupIcon, PaperAirplaneIcon } from "@heroicons/react/24/solid";
import ApplyForm from "../components/ApplyForm";
import { Link } from "react-router-dom";

export default function Jobs() {
  const [applyJobId, setApplyJobId] = useState(null);
  const { token } = useContext(AuthContext);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Pagination & recherche
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [perPage] = useState(4);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setLoading(true);
        const res = await api.get("/jobs", {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
          params: { search, page, per_page: perPage },
        });

        // Try several places for the items array
        let jobsData = [];
        if (Array.isArray(res.data)) jobsData = res.data;
        else if (Array.isArray(res.data.data)) jobsData = res.data.data;
        else if (Array.isArray(res.data.jobs)) jobsData = res.data.jobs;
        else jobsData = [];

        setJobs(jobsData);

        // Robust pagination detection
        const meta = res.data?.meta || res.data || {};
        let lastPage = meta?.last_page || meta?.lastPage || meta?.last || null;

        if (!lastPage && meta?.total && meta?.per_page) {
          lastPage = Math.ceil(meta.total / meta.per_page);
        }

        // Correction : utilisation de perPage au lieu de 4
        if (!lastPage && res.headers) {
          const totalHeader = res.headers['x-total-count'] || res.headers['x-total'];
          if (totalHeader) lastPage = Math.ceil(parseInt(totalHeader, 10) / perPage); // Base 10 au lieu de 4
        }

        setTotalPages(lastPage || 1);
      } catch (err) {
        console.error(err);
        setError("Impossible de charger les offres d'emploi.");
      } finally {
        setLoading(false);
      }
    };
    fetchJobs();
  }, [token, page, search, perPage]); // Ajout de perPage dans les dépendances

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
    setPage(1); // reset page à chaque recherche
  };

  const handlePrevPage = () => setPage((p) => Math.max(p - 1, 1));
  const handleNextPage = () => setPage((p) => Math.min(p + 1, totalPages));

  // Fonction pour générer les numéros de page (optionnel)
  const renderPageNumbers = () => {
    const pages = [];
    const maxVisiblePages = 5;
    
    let startPage = Math.max(1, page - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
    
    // Ajuster si on est près de la fin
    if (endPage - startPage + 1 < maxVisiblePages) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }
    
    for (let i = startPage; i <= endPage; i++) {
      pages.push(
        <button
          key={i}
          onClick={() => setPage(i)}
          className={`px-3 py-1 border rounded-md ${
            page === i 
              ? "bg-emerald-500 text-white border-emerald-500" 
              : "hover:bg-gray-100"
          }`}
        >
          {i}
        </button>
      );
    }
    
    return pages;
  };

  if (loading) return <p className="text-center mt-10">Chargement...</p>;
  if (error) return <p className="text-center mt-10 text-red-500">{error}</p>;

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">Offres d'emploi</h1>

      <div className="flex justify-center mb-6">
        <input
          type="text"
          value={search}
          onChange={handleSearchChange}
          placeholder="Rechercher par titre, entreprise ou lieu..."
          className="border rounded-md px-4 py-2 w-full max-w-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
        />
      </div>

      {jobs.length === 0 && !loading && (
        <p className="text-center text-gray-500">Aucune offre disponible.</p>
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
              <p className="text-gray-700 break-all overflow-hidden line-clamp-3">
                {job.description}
              </p>
            </div>

            <div className="mt-4 flex justify-between items-center">
              <div className="flex gap-2">
                {/* Bouton Voir Détails */}
                <Link
                  to={`/jobs/${job.id}`}
                  className="px-3 py-1 border border-emerald-500 text-emerald-600 rounded-md hover:bg-emerald-50 transition"
                >
                  Voir détails
                </Link>

                {/* Bouton Postuler */}
                <button
                  onClick={() => {
                    if (!token) {
                      toast.error("Connectez-vous pour postuler !", { autoClose: 7000 });
                      return;
                    }
                    setApplyJobId(job.id);
                  }}
                  className="flex items-center gap-2 px-3 py-1 bg-emerald-500 text-white rounded-md hover:bg-emerald-600 transition"
                >
                  <PaperAirplaneIcon className="w-5 h-5" />
                  Postuler
                </button>
              </div>

              <div className="flex items-center gap-1 text-gray-600">
                <UserGroupIcon className="w-5 h-5" />
                <span>{job.applications_count || 0}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination améliorée */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 mt-6">
          <button
            onClick={handlePrevPage}
            disabled={page === 1}
            className="px-4 py-2 border rounded-md hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Précédent
          </button>
          
          {/* Affichage des numéros de page */}
          <div className="flex gap-1">
            {renderPageNumbers()}
          </div>
          
          <button
            onClick={handleNextPage}
            disabled={page === totalPages}
            className="px-4 py-2 border rounded-md hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Suivant
          </button>
        </div>
      )}

      {applyJobId && (
        <ApplyForm
          jobId={applyJobId}
          token={token}
          onClose={() => setApplyJobId(null)}
        />
      )}
    </div>
  );
}