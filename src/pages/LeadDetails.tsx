import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  getLeadById,
  updateLead,
  deleteLead,
} from "../services/api";
import { useAuth } from "../context/AuthContext";
import Spinner from "../components/common/Spinner";

function LeadDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { token, user } = useAuth();

  const [lead, setLead] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);

  const fetchLead = async () => {
    try {
      if (!token || !id) return;

      const response = await getLeadById(token, id);
      setLead(response);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLead();
  }, []);

  const handleUpdate = async () => {
    try {
      if (!token || !id) return;

      await updateLead(token, id, {
        name: lead.name,
        email: lead.email,
        status: lead.status,
        source: lead.source,
      });

      setEditing(false);
      fetchLead();
    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = async () => {
    try {
      if (!token || !id) return;

      await deleteLead(token, id);

      navigate("/dashboard");
    } catch (error) {
      console.error(error);
    }
  };

  if (loading) {
    return <Spinner />;
  }

  if (!lead) {
    return (
      <div className="p-10 text-center">
        Lead not found
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-xl mx-auto bg-white shadow rounded-xl p-8">
        <h1 className="text-2xl font-bold mb-6">
          Lead Details
        </h1>

        <div className="space-y-4">
          <input
            value={lead.name}
            disabled={!editing}
            onChange={(e) =>
              setLead({
                ...lead,
                name: e.target.value,
              })
            }
            className="w-full border p-3 rounded"
          />

          <input
            value={lead.email}
            disabled={!editing}
            onChange={(e) =>
              setLead({
                ...lead,
                email: e.target.value,
              })
            }
            className="w-full border p-3 rounded"
          />

          <select
            value={lead.status}
            disabled={!editing}
            onChange={(e) =>
              setLead({
                ...lead,
                status: e.target.value,
              })
            }
            className="w-full border p-3 rounded"
          >
            <option>New</option>
            <option>Contacted</option>
            <option>Qualified</option>
            <option>Lost</option>
          </select>

          <select
            value={lead.source}
            disabled={!editing}
            onChange={(e) =>
              setLead({
                ...lead,
                source: e.target.value,
              })
            }
            className="w-full border p-3 rounded"
          >
            <option>Website</option>
            <option>Instagram</option>
            <option>Referral</option>
          </select>

          <p className="text-gray-500">
            Created:{" "}
            {new Date(
              lead.createdAt
            ).toLocaleDateString()}
          </p>
        </div>

        <div className="flex gap-3 mt-6">
          <button
            onClick={() =>
              navigate("/dashboard")
            }
            className="bg-gray-400 text-white px-4 py-2 rounded"
          >
            Back
          </button>

          {user?.role === "Admin" && (
            <>
              {!editing ? (
                <button
                  onClick={() =>
                    setEditing(true)
                  }
                  className="bg-blue-500 text-white px-4 py-2 rounded"
                >
                  Edit
                </button>
              ) : (
                <button
                  onClick={handleUpdate}
                  className="bg-green-500 text-white px-4 py-2 rounded"
                >
                  Save
                </button>
              )}

              <button
                onClick={handleDelete}
                className="bg-red-500 text-white px-4 py-2 rounded"
              >
                Delete
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default LeadDetails;