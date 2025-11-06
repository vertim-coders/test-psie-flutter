import { useParams } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import { api } from "../api";
import { AuthContext } from "../context/AuthContext";
import { toast } from "react-toastify";
import ApplyForm from "../components/ApplyForm";

export default function JobDetails() {
    const [showApplyForm, setShowApplyForm] = useState(false);
  const { id } = useParams();
  const { token } = useContext(AuthContext);
  const [job, setJob] = useState(null);

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const res = await api.get(`/jobs/${id}`);
        setJob(res.data);
      } catch (error) {
        console.error(error);
        toast.error("Impossible de charger l'offre.");
      }
    };

    fetchJob();
  }, [id]);

  if (!job) return <p className="text-center mt-10">Chargement...</p>;

const handleApply = () => {
  if (!token) {
    toast.warning("Veuillez vous connecter pour postuler.");
    return;
  }
  setShowApplyForm(true); // on ouvre le modal
};

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">{job.title}</h1>
      <p className="text-gray-600">Entreprise : {job.company}</p>
      <p className="text-gray-600">Lieu : {job.location || "Non spécifié"}</p>

      <p className="mt-4 text-gray-800 whitespace-pre-line">{job.description}</p>

      <button
        onClick={handleApply}
        className="mt-6 px-6 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg transition"
      >
        📩 Postuler
      </button>
      {showApplyForm && (
  <ApplyForm
    jobId={id}
    token={token}
    onClose={() => setShowApplyForm(false)}
  />
)}

    </div>
  );
}
