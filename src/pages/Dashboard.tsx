import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import useDebounce from "../hooks/useDebounce";
import {
  getLeads,
  createLead,
} from "../services/api";
import Spinner from "../components/common/Spinner";

function Dashboard() {
  const { logout, token, user } = useAuth();
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [sourceFilter, setSourceFilter] = useState("");
  const [sortOrder, setSortOrder] = useState("latest");
  const [currentPage, setCurrentPage] = useState(1);

  const [leads, setLeads] = useState<any[]>([]);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);

  const [showModal, setShowModal] = useState(false);

  const [leadForm, setLeadForm] = useState({
    name: "",
    email: "",
    status: "New",
    source: "Website",
  });

  const debouncedSearch = useDebounce(searchTerm, 500);

  const fetchLeads = async () => {
    try {
      if (!token) return;

      setLoading(true);

      const response = await getLeads(token, {
        search: debouncedSearch,
        status: statusFilter,
        source: sourceFilter,
        sort: sortOrder,
        page: currentPage,
      });

      setLeads(response.leads);
      setTotalPages(response.pagination.totalPages || 1);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, [
    token,
    debouncedSearch,
    statusFilter,
    sourceFilter,
    sortOrder,
    currentPage,
  ]);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const handleCreateLead = async () => {
    try {
      if (!token) return;

      await createLead(token, leadForm);

      setShowModal(false);

      setLeadForm({
        name: "",
        email: "",
        status: "New",
        source: "Website",
      });

      fetchLeads();
    } catch (error) {
      console.error(error);
    }
  };

  const handleExportCSV = () => {
    const headers = [
      "_id",
      "name",
      "email",
      "status",
      "source",
      "createdAt",
    ];

    const rows = leads.map((lead) => [
      lead._id,
      lead.name,
      lead.email,
      lead.status,
      lead.source,
      lead.createdAt,
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map((row) => row.join(",")),
    ].join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "leads.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="bg-white shadow px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">
          Smart Leads Dashboard
        </h1>

        <div className="flex gap-3">
          {user?.role === "Admin" && (
            <button
              onClick={() => setShowModal(true)}
              className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
            >
              Add Lead
            </button>
          )}

          <button
            onClick={handleExportCSV}
            className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600"
          >
            Export CSV
          </button>

          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
          >
            Logout
          </button>
        </div>
      </div>

      <div className="p-6">
        <div className="bg-white p-4 rounded-xl shadow mb-6 flex flex-col md:flex-row gap-4">
          <input
            type="text"
            placeholder="Search by name or email..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
            className="flex-1 border border-gray-300 rounded-lg px-4 py-3"
          />

          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="border border-gray-300 rounded-lg px-4 py-3"
          >
            <option value="">All Status</option>
            <option value="New">New</option>
            <option value="Contacted">Contacted</option>
            <option value="Qualified">Qualified</option>
            <option value="Lost">Lost</option>
          </select>

          <select
            value={sourceFilter}
            onChange={(e) => {
              setSourceFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="border border-gray-300 rounded-lg px-4 py-3"
          >
            <option value="">All Sources</option>
            <option value="Website">Website</option>
            <option value="Instagram">Instagram</option>
            <option value="Referral">Referral</option>
          </select>

          <select
            value={sortOrder}
            onChange={(e) => {
              setSortOrder(e.target.value);
              setCurrentPage(1);
            }}
            className="border border-gray-300 rounded-lg px-4 py-3"
          >
            <option value="latest">Latest</option>
            <option value="oldest">Oldest</option>
          </select>
        </div>

        {loading ? (
          <Spinner />
        ) : (
          <>
            <div className="bg-white rounded-xl shadow overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-200">
                  <tr>
                    <th className="text-left px-6 py-4">Name</th>
                    <th className="text-left px-6 py-4">Email</th>
                    <th className="text-left px-6 py-4">Status</th>
                    <th className="text-left px-6 py-4">Source</th>
                    <th className="text-left px-6 py-4">Created At</th>
                    <th className="text-left px-6 py-4">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {leads.length > 0 ? (
                    leads.map((lead) => (
                      <tr key={lead._id} className="border-t">
                        <td className="px-6 py-4">{lead.name}</td>
                        <td className="px-6 py-4">{lead.email}</td>
                        <td className="px-6 py-4">{lead.status}</td>
                        <td className="px-6 py-4">{lead.source}</td>
                        <td className="px-6 py-4">
                          {new Date(
                            lead.createdAt
                          ).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4">
                          <button
                            onClick={() =>
                              navigate(`/leads/${lead._id}`)
                            }
                            className="bg-blue-500 text-white px-3 py-2 rounded-lg"
                          >
                            View
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan={6}
                        className="text-center py-10 text-gray-500"
                      >
                        No leads found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="flex justify-center gap-4 mt-6">
              <button
                disabled={currentPage === 1}
                onClick={() =>
                  setCurrentPage((prev) => prev - 1)
                }
                className="bg-gray-300 px-4 py-2 rounded"
              >
                Previous
              </button>

              <span>
                Page {currentPage} of {totalPages}
              </span>

              <button
                disabled={currentPage === totalPages}
                onClick={() =>
                  setCurrentPage((prev) => prev + 1)
                }
                className="bg-gray-300 px-4 py-2 rounded"
              >
                Next
              </button>
            </div>
          </>
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center">
          <div className="bg-white p-6 rounded-xl w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">
              Add Lead
            </h2>

            <div className="flex flex-col gap-4">
              <input
                placeholder="Name"
                value={leadForm.name}
                onChange={(e) =>
                  setLeadForm({
                    ...leadForm,
                    name: e.target.value,
                  })
                }
                className="border p-3 rounded"
              />

              <input
                placeholder="Email"
                value={leadForm.email}
                onChange={(e) =>
                  setLeadForm({
                    ...leadForm,
                    email: e.target.value,
                  })
                }
                className="border p-3 rounded"
              />

              <select
                value={leadForm.status}
                onChange={(e) =>
                  setLeadForm({
                    ...leadForm,
                    status: e.target.value,
                  })
                }
                className="border p-3 rounded"
              >
                <option>New</option>
                <option>Contacted</option>
                <option>Qualified</option>
                <option>Lost</option>
              </select>

              <select
                value={leadForm.source}
                onChange={(e) =>
                  setLeadForm({
                    ...leadForm,
                    source: e.target.value,
                  })
                }
                className="border p-3 rounded"
              >
                <option>Website</option>
                <option>Instagram</option>
                <option>Referral</option>
              </select>

              <button
                onClick={handleCreateLead}
                className="bg-blue-500 text-white py-3 rounded"
              >
                Create Lead
              </button>

              <button
                onClick={() => setShowModal(false)}
                className="bg-gray-300 py-3 rounded"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;
