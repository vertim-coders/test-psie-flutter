// src/pages/AdminJobs.jsx
import { useEffect, useState, useContext } from "react";
import { api } from "../api";
import { AuthContext } from "../context/AuthContext";
import { toast } from "react-toastify";

export default function AdminJobs() {
  const { token } = useContext(AuthContext);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const jobsPerPage = 4;
  const indexOfLastJob = currentPage * jobsPerPage;
  const indexOfFirstJob = indexOfLastJob - jobsPerPage;

  const currentJobs = jobs.slice(indexOfFirstJob, indexOfLastJob);
  const totalPages = Math.ceil(jobs.length / jobsPerPage);

  // Modals
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editJob, setEditJob] = useState(null);
  const [showApplicationsModal, setShowApplicationsModal] = useState(false);
  const [selectedJobApplications, setSelectedJobApplications] = useState([]);

  // Form inputs
  const [formData, setFormData] = useState({
    title: "",
    company: "",
    location: "",
    description: "",
    salary_min: "",
    salary_max: "",
    published_at: "",
  });

  // Fetch jobs
  const fetchJobs = async () => {
    try {
      setLoading(true);
      const res = await api.get("/jobs", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const jobsData = Array.isArray(res.data) ? res.data : res.data.data || [];
      setJobs(jobsData);
    } catch (err) {
      console.error(err);
      toast.error("Impossible de charger les offres.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  // Pagination handlers
  const handlePrevPage = () => setCurrentPage((p) => Math.max(p - 1, 1));
  const handleNextPage = () => setCurrentPage((p) => Math.min(p + 1, totalPages));

  // CRUD actions
  const handleDelete = async (id) => {
    if (!window.confirm("Voulez-vous vraiment supprimer cette offre ?")) return;
    try {
      await api.delete(`/jobs/${id}`, { headers: { Authorization: `Bearer ${token}` } });
      toast.success("Offre supprimée !");
      setJobs(jobs.filter((job) => job.id !== id));
    } catch (err) {
      console.error(err);
      toast.error("Erreur lors de la suppression.");
    }
  };

  const handleOpenEditModal = (job) => {
    setEditJob(job);
    setFormData({
      title: job.title,
      company: job.company,
      location: job.location || "",
      description: job.description,
      salary_min: job.salary_min || "",
      salary_max: job.salary_max || "",
      published_at: job.published_at ? job.published_at.split("T")[0] : "",
    });
    setShowEditModal(true);
  };

  const handleFormChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCreateJob = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/jobs", formData, { headers: { Authorization: `Bearer ${token}` } });
      toast.success("Offre créée !");
      setJobs([res.data, ...jobs]);
      setShowCreateModal(false);
      setFormData({
        title: "",
        company: "",
        location: "",
        description: "",
        salary_min: "",
        salary_max: "",
        published_at: "",
      });
    } catch (err) {
      console.error(err);
      toast.error("Erreur lors de la création.");
    }
  };

  const handleUpdateJob = async (e) => {
    e.preventDefault();
    try {
      const res = await api.put(`/jobs/${editJob.id}`, formData, { headers: { Authorization: `Bearer ${token}` } });
      toast.success("Offre modifiée !");
      setJobs(jobs.map((j) => (j.id === editJob.id ? res.data : j)));
      setShowEditModal(false);
      setEditJob(null);
    } catch (err) {
      console.error(err);
      toast.error("Erreur lors de la modification.");
    }
  };

  // Applications modal
const handleViewApplications = async (jobId) => {
  try {
    const res = await api.get(`/jobs/${jobId}/applications`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    setSelectedJobApplications(Array.isArray(res.data) ? res.data : []);
    setShowApplicationsModal(true);
  } catch (err) {
    console.error(err);
    toast.error("Impossible de charger les candidatures.");
  }
};



  if (loading) return <p className="text-center mt-10">Chargement...</p>;

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">Gestion des Offres</h1>

      {/* Create Button */}
      <div className="flex justify-end mb-4">
        <button
          onClick={() => setShowCreateModal(true)}
          className="px-4 py-2 bg-emerald-500 text-white rounded-md hover:bg-emerald-600 transition"
        >
          + Créer une offre
        </button>
      </div>

      {/* Jobs Grid */}
      {jobs.length === 0 ? (
        <p className="text-center text-gray-500">Aucune offre disponible.</p>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {currentJobs.map((job) => (
              <div key={job.id} className="border rounded-lg p-4 shadow hover:shadow-lg transition flex flex-col justify-between">
                <div>
                  <h2 className="text-xl font-semibold mb-2">{job.title}</h2>
                  <p className="text-gray-600 mb-1"><span className="font-semibold">Entreprise:</span> {job.company}</p>
                  {job.location && <p className="text-gray-600 mb-1"><span className="font-semibold">Lieu:</span> {job.location}</p>}
                  {job.salary_min && job.salary_max && (
                    <p className="text-gray-600 mb-2"><span className="font-semibold">Salaire:</span> {job.salary_min} - {job.salary_max} €</p>
                  )}
                  <p className="text-gray-700 break-words line-clamp-3 overflow-hidden text-ellipsis">{job.description}</p>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <button onClick={() => handleOpenEditModal(job)} className="px-3 py-1 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition">Modifier</button>
                  <button onClick={() => handleDelete(job.id)} className="px-3 py-1 bg-red-500 text-white rounded-md hover:bg-red-600 transition">Supprimer</button>
                  <button onClick={() => handleViewApplications(job.id)} className="px-3 py-1 bg-gray-500 text-white rounded-md hover:bg-gray-600 transition">Candidatures</button>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          {jobs.length > jobsPerPage && (
            <div className="flex justify-center gap-4 mt-6">
              <button onClick={handlePrevPage} disabled={currentPage === 1} className="px-4 py-2 border rounded-md hover:bg-gray-100 disabled:opacity-50">Précédent</button>
              <span className="px-2 py-2">{currentPage} / {totalPages}</span>
              <button onClick={handleNextPage} disabled={currentPage === totalPages} className="px-4 py-2 border rounded-md hover:bg-gray-100 disabled:opacity-50">Suivant</button>
            </div>
          )}
        </>
      )}

      {/* Create Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
          <form onSubmit={handleCreateJob} className="bg-white p-6 rounded-lg w-full max-w-lg space-y-3 overflow-y-auto max-h-[80vh]">
            <h2 className="text-xl font-bold mb-2">Créer une Offre</h2>
            {["title","company","location","description","salary_min","salary_max","published_at"].map((field) => (
              <input
                key={field}
                type={field==="published_at"?"date":"text"}
                name={field}
                placeholder={field.replace("_"," ")}
                value={formData[field]}
                onChange={handleFormChange}
                className="w-full border p-2 rounded-md"
                required={field !== "location" && field !== "salary_min" && field !== "salary_max"}
              />
            ))}
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setShowCreateModal(false)} className="px-4 py-2 border rounded-md hover:bg-gray-100">Annuler</button>
              <button type="submit" className="px-4 py-2 bg-emerald-500 text-white rounded-md hover:bg-emerald-600">Créer</button>
            </div>
          </form>
        </div>
      )}

      {/* Edit Modal */}
      {showEditModal && editJob && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
          <form onSubmit={handleUpdateJob} className="bg-white p-6 rounded-lg w-full max-w-lg space-y-3 overflow-y-auto max-h-[80vh]">
            <h2 className="text-xl font-bold mb-2">Modifier l'Offre</h2>
            {["title","company","location","description","salary_min","salary_max","published_at"].map((field) => (
              <input
                key={field}
                type={field==="published_at"?"date":"text"}
                name={field}
                placeholder={field.replace("_"," ")}
                value={formData[field]}
                onChange={handleFormChange}
                className="w-full border p-2 rounded-md"
                required={field !== "location" && field !== "salary_min" && field !== "salary_max"}
              />
            ))}
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setShowEditModal(false)} className="px-4 py-2 border rounded-md hover:bg-gray-100">Annuler</button>
              <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600">Enregistrer</button>
            </div>
          </form>
        </div>
      )}

      {/* Applications Modal */}
      {showApplicationsModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
          <div className="bg-white p-6 rounded-lg w-full max-w-2xl max-h-[80vh] overflow-y-auto">
            <h2 className="text-xl font-bold mb-4">Candidatures</h2>
            {selectedJobApplications.length === 0 ? (
              <p className="text-gray-500">Aucune candidature pour cette offre.</p>
            ) : (
              <ul className="space-y-3">
{selectedJobApplications.map((app) => (
  <li key={app.id} className="border p-2 rounded-md flex justify-between items-center">
    <div>
      <p className="font-semibold">{app.user.name}</p>
      <p className="text-gray-600">
        CV: {app.cv_url ? <a href={app.cv_url} target="_blank" className="text-blue-500 underline">Voir</a> : "Non disponible"}
      </p>
      <p className="text-gray-600">Status: {app.status}</p>
    </div>
    <div className="flex flex-col gap-2">
      <select
        value={app.status}
        onChange={(e) => {
          const newStatus = e.target.value;
          setSelectedJobApplications(selectedJobApplications.map(a => 
            a.id === app.id ? { ...a, status: newStatus } : a
          ));
        }}
        className="border p-1 rounded-md"
      >
        <option value="submitted">Submitted</option>
        <option value="reviewed">Reviewed</option>
        <option value="rejected">Rejected</option>
      </select>
<button
  onClick={async () => {
    try {
      await api.patch(`/applications/${app.id}`, { status: app.status }, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setSelectedJobApplications(prev =>
        prev.map((a) => a.id === app.id ? { ...a, status: app.status } : a)
      );

      toast.success("Statut mis à jour !");
    } catch (err) {
      console.error(err);
      toast.error("Erreur lors de la mise à jour.");
    }
  }}
  className="px-2 py-1 bg-yellow-500 text-white rounded-md hover:bg-yellow-600"
>
  Changer statut
</button>

    </div>
  </li>
))}
              </ul>
            )}
            <div className="flex justify-end mt-4">
              <button onClick={() => setShowApplicationsModal(false)} className="px-4 py-2 border rounded-md hover:bg-gray-100">Fermer</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
