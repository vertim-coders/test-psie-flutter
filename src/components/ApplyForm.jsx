// src/components/ApplyForm.jsx
import { useState } from "react";
import { api } from "../api";
import { toast } from "react-toastify";

export default function ApplyForm({ jobId, token, onClose }) {
  const [coverLetter, setCoverLetter] = useState("");
  const [cv, setCv] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!cv) {
      toast.error("Veuillez sélectionner un CV PDF !");
      return;
    }

    const formData = new FormData();
    formData.append("cover_letter", coverLetter);
    formData.append("cv", cv);

    try {
      setLoading(true);
      await api.post(`/jobs/${jobId}/apply`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });
      toast.success("Votre candidature a été envoyée !");
      onClose(); // fermer le modal
    } catch (err) {
      console.error(err);
      toast.error("Impossible de postuler !");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <form
        className="bg-white p-6 rounded-lg w-full max-w-md"
        onSubmit={handleSubmit}
      >
        <h2 className="text-xl font-semibold mb-4">Postuler à l'offre</h2>

        <textarea
          placeholder="Lettre de motivation"
          className="border p-2 w-full mb-4 rounded"
          value={coverLetter}
          onChange={(e) => setCoverLetter(e.target.value)}
        />

        <input
          type="file"
          accept="application/pdf"
          onChange={(e) => setCv(e.target.files[0])}
          className="mb-4"
        />

        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 border rounded"
          >
            Annuler
          </button>
          <button
            type="submit"
            className="px-4 py-2 bg-emerald-500 text-white rounded hover:bg-emerald-600 transition"
            disabled={loading}
          >
            {loading ? "Envoi..." : "Postuler"}
          </button>
        </div>
      </form>
    </div>
  );
}
