import { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { getRole, deleteRole } from "../../services/rolesService";
import Swal from "sweetalert2";
import AdminLayout from "../../layouts/AdminLayout";
import PageTitle from "../../components/PageTitle";
import ActionButton from "../../components/ActionButton";
import PageLoader from "../../components/PageLoader";

// import { usePermissions } from "../../context/PermissionsContext";
import { useSelector } from "react-redux";
import { CheckCircleIcon } from "lucide-react";

export default function RoleDetails() {
  // const { hasPermission } = usePermissions();
  const { permissions } = useSelector((state) => state.permission);
  const hasPermission = (perm) => permissions.includes(perm);

  const { id } = useParams();
  const navigate = useNavigate();
  const [Role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const u = await getRole(id);
        setRole(u);
      } catch (err) {
        Swal.fire("Error", err.message || "Failed to load", "error");
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  const handleDelete = async () => {
    const result = await Swal.fire({
      title: "Delete Role?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Delete",
      confirmButtonColor: "#d33",
    });

    if (!result.isConfirmed) return;

    try {
      await deleteRole(id);
      Swal.fire("Deleted", "Role deleted", "success");
      navigate("/Roles");
    } catch (err) {
      Swal.fire("Error", err.message || "Delete failed", "error");
    }
  };

  const groupedPermissions = Role?.permissions.reduce((acc, perm) => {
    const module = perm.module || perm.name.split("-")[1] || "Other";
    if (!acc[module]) acc[module] = [];
    acc[module].push(perm);
    return acc;
  }, {});

  return (
    <AdminLayout title="Role Details">
      <PageTitle title="Role Details" subtitle="View Role Details" />

      {loading && <PageLoader />}

      {!loading && !Role && <div className="p-6">Role not found.</div>}

      {!loading && Role && (
        <>
          <div className="py-2 max-w-full">
            <div className="flex items-start justify-between">
              <h3 className="text-xl font-semibold">{Role.name}</h3>
              <div className="flex gap-2">
                {hasPermission("view-role") && (
                  <ActionButton type="manage" to={`/Roles`}>
                    Manage
                  </ActionButton>
                )}
                {hasPermission("edit-role") && (
                  <ActionButton type="edit" to={`/Roles/${Role.id}/edit`}>
                    Edit
                  </ActionButton>
                )}
                {hasPermission("delete-role") && (
                  <ActionButton type="delete" onClick={handleDelete}>
                    Delete
                  </ActionButton>
                )}
              </div>
            </div>

            <div className="mt-4 bg-white border rounded p-4">
              <p>
                <strong>Name:</strong> {Role.name}
              </p>
              <p>
                <strong>Label:</strong> {Role.label}
              </p>
              <div className="mb-2">
                <strong>Permissions:</strong>
                <br />
                {Object.keys(groupedPermissions).length > 0 ? (
                  Object.entries(groupedPermissions).map(([group, perms]) => (
                    <div key={group} className="mb-2">
                      <h4 className="font-semibold text-gray-700">{group}</h4>
                      <div className="flex flex-wrap">
                        {perms.map((p) => (
                          <span
                            key={p.id}
                            className="flex items-center m-1 px-2 py-1  border border-green-600  bg-green-100 text-gray-600 rounded text-xs"
                          >
                            <CheckCircleIcon className="w-4 h-4 mr-1" />{" "}
                            {/* small spacing */}
                            {p.label}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))
                ) : (
                  <span className="text-gray-500 italic">
                    No permissions assigned
                  </span>
                )}
              </div>

              <p className="text-sm text-gray-500 mt-2">
                Created: {new Date(Role.created_at).toLocaleString()}
              </p>
            </div>
          </div>
        </>
      )}
    </AdminLayout>
  );
}
