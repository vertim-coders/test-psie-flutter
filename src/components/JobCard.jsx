export default function JobCard({ job }) {
  return (
    <div className="bg-white shadow-md rounded-lg p-4 hover:shadow-xl transition">
      <h2 className="text-xl font-semibold text-gray-800">{job.title}</h2>
      <p className="text-gray-600">{job.company} - {job.location}</p>
      <p className="mt-2 text-gray-500 text-sm">
        Salaire: {job.salary_min || 'N/A'} - {job.salary_max || 'N/A'}
      </p>
      <button className="mt-3 px-4 py-2 bg-emerald-500 text-white rounded-md hover:bg-emerald-600 transition">
        Voir Détails
      </button>
    </div>
  );
}
