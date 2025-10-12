import { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import {
  getEmployee,
  deleteEmployee,
} from "../../services/employeeService";

import Swal from "sweetalert2";
import AdminLayout from "../../layouts/AdminLayout";
import PageTitle from "../../components/PageTitle";
import ActionButton from "../../components/ActionButton";
import PageLoader from "../../components/PageLoader";

// import { usePermissions } from "../../context/PermissionsContext";
import { useSelector } from "react-redux";

export default function EmployeeDetails() {
  // const { hasPermission } = usePermissions();
  const { permissions } = useSelector((state) => state.permission);
  const hasPermission = (perm) => permissions.includes(perm);

  const { id } = useParams();
  const navigate = useNavigate();
  const [Employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const u = await getEmployee(id);
        setEmployee(u);
      } catch (err) {
        Swal.fire("Error", err.message || "Failed to load", "error");
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  const handleDelete = async () => {
    const result = await Swal.fire({
      title: "Delete Employee?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Delete",
      confirmButtonColor: "#d33",
    });

    if (!result.isConfirmed) return;

    try {
      await deleteEmployee(id);
      Swal.fire("Deleted", "Employee deleted", "success");
      navigate("/master-data");
    } catch (err) {
      Swal.fire("Error", err.message || "Delete failed", "error");
    }
  };

  // if (loading) return <div className="p-6">Loading...</div>;

  return (
    <AdminLayout title="Master Data Details">
      <PageTitle
        title="Master Data Details"
        subtitle="View Master Data Details"
      />

      {loading && <PageLoader />}

      {!loading && !Employee && (
        <div className="p-6">Employee not found.</div>
      )}

      {!loading && Employee && (
        <>
          <div className="py-2 max-w-2xl">
            <div className="flex items-start justify-between">
              <h3 className="text-xl font-semibold">{Employee.name}</h3>
              <div className="flex gap-2">
                {hasPermission("view-master-data") && (
                  <ActionButton type="manage" to={`/master-data`}>
                    Manage
                  </ActionButton>
                )}
                {hasPermission("edit-master-data") && (
                  <ActionButton
                    type="edit"
                    to={`/master-data/${Employee.id}/edit`}
                  >
                    Edit
                  </ActionButton>
                )}
                {hasPermission("delete-master-data") && (
                  <ActionButton type="delete" onClick={handleDelete}>
                    Delete
                  </ActionButton>
                )}
              </div>
            </div>

            <div className="mt-4 bg-white border rounded p-4">
              <p className="flex items-center justify-between">
                <span>
                  <strong>Type:</strong> {Employee.type}
                </span>
                {Employee.status ? (
                  <span className="px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-700 border border-green-900">
                    Active
                  </span>
                ) : (
                  <span className="px-2 py-1 text-xs font-semibold rounded-full bg-red-100 text-red-700 border border-red-900">
                    Inactive
                  </span>
                )}
              </p>

              <p>
                <strong>Name:</strong> {Employee.name}
              </p>
              <p>
                <strong>Code:</strong> {Employee.code}
              </p>
              <p>
                <strong>Parent:</strong> {Employee.parent?.name}
              </p>
              <p className="text-sm text-gray-500 mt-2">
                Created: {new Date(Employee.created_at).toLocaleString()}
              </p>
            </div>
          </div>
        </>
      )}
    </AdminLayout>
  );
}
