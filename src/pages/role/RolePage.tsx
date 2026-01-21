import { useEffect, useState } from "react";
import type { Role } from "../../types/role";
import { roleServices } from "../../services/roleServices";
import Layout from "../../components/layout/MainLayout";
import { Loader2 } from "lucide-react";
import Modal from "../../components/common/Modal";

export default function RolePage() {
    const [roles, setRoles] = useState<Role[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    // State modal create
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [newRoleName, setNewRoleName] = useState("");
    const [modalLoading, setModalLoading] = useState(false);
    
    const [selectedItem, setSelectedItem] = useState<Role | null>(null);

    // State modal update
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [editRoleName, setEditRoleName] = useState("");

    // State modal delete
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [deletingId, setDeletingId] = useState<number | null>(null);


    useEffect(() => {
        const fetchRoles = async () => {
            try {
                console.log("Fetching roles...");
                const data = await roleServices.getAllRole();
                console.log("API Response:", data);
                setRoles(data);
            } catch (err) {
                console.error("Error fetching roles:", err);
                setError("Gagal memuat data role");
            } finally {
                setLoading(false);
            }
        };

        fetchRoles();
    }, []);

    // ================= CREATE ROLE =================
    const handleCreateRole = async () => {
        if (!newRoleName.trim()) return;

        setModalLoading(true);
        try {
            const createdRole = await roleServices.createRole(newRoleName);
            setRoles(prev => [...prev, createdRole]);
            setIsCreateModalOpen(false);
            setNewRoleName("");
        } catch (err) {
            alert("Gagal membuat role");
        } finally {
            setModalLoading(false);
        }
    };

    // ================= EDIT ROLE =================
    const openEditModal = (role: Role) => {
        setSelectedItem(role);
        setEditRoleName(role.roleName);
        setIsEditModalOpen(true);
    };

    const handleUpdateRole = async () => {
        if (!selectedItem || !editRoleName.trim()) return;

        setModalLoading(true);
        try {
            const updatedRole = await roleServices.updateRole(selectedItem.id, editRoleName);
            // update state roles
            setRoles(prev =>
                prev.map(r => (r.id === updatedRole.id ? updatedRole : r))
            );
            setIsEditModalOpen(false);
            setSelectedItem(null);
        } catch (err) {
            alert("Gagal mengupdate role");
        } finally {
            setModalLoading(false);
        }
    };

    // ================= DELETE ROLE =================
    const handleDelete = async (item: Role) => {
        setSelectedItem(item);
        setShowDeleteModal(true);
    };

    const confirmDelete = async () => {
        if (!selectedItem) return;

        setDeletingId(selectedItem.id);
        try {
            await roleServices.deleteRole(selectedItem.id);
            setRoles(prev => prev.filter(role => role.id !== selectedItem.id));
        } catch (error) {
            console.error('Error deleting:', error);
            alert('Gagal menghapus berita');
        } finally {
            setDeletingId(null);
            setSelectedItem(null);
            setShowDeleteModal(false);
        }
    };

    if (loading) {
        return (
            <Layout title="Role Management">
                <div className="flex items-center justify-center min-h-screen">
                    <div className="text-center">
                        <Loader2 className="w-8 h-8 animate-spin" />
                        <p>Loading...</p>
                    </div>
                </div>
            </Layout>
        );
    }

    if (error) {
        return (
            <Layout title="Role Management">
                <div className="flex items-center justify-center min-h-screen">
                    <div className="text-center">
                        <p>{error}</p>
                    </div>
                </div>
            </Layout>
        );
    }

    return (
        <Layout title="Role Management">
            <div className="p-4">
                <div className="flex justify-end mb-4">
                    <button
                        onClick={() => setIsCreateModalOpen(true)}
                        className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600"
                    >
                        Tambah Role
                    </button>
                </div>

                <div className="overflow-x-auto">
                    <table className="min-w-full bg-white border border-gray-200">
                        <thead>
                            <tr>
                                <th className="py-2 px-4 border-b">ID</th>
                                <th className="py-2 px-4 border-b">Nama Role</th>
                                <th className="py-2 px-4 border-b">Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            {roles.map(role => (
                                <tr key={role.id}>
                                    <td className="py-2 px-4 border-b">{role.id}</td>
                                    <td className="py-2 px-4 border-b">{role.roleName}</td>
                                    <td className="py-2 px-4 border-b">
                                        <button
                                            onClick={() => openEditModal(role)}
                                            className="text-blue-500 hover:text-blue-700 mr-2"
                                        >
                                            Edit
                                        </button>
                                        <button
                                            onClick={() => handleDelete(role)}
                                            className="text-red-500 hover:text-red-700"
                                        >
                                            Hapus
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* ===== MODAL CREATE ROLE ===== */}
            <Modal
                isOpen={isCreateModalOpen}
                onClose={() => setIsCreateModalOpen(false)}
                title="Tambah Role Baru"
                confirmText="Simpan"
                cancelText="Batal"
                onConfirm={handleCreateRole}
                isLoading={modalLoading}
            >
                <div className="flex flex-col gap-2">
                    <label htmlFor="roleNameCreate" className="font-medium">
                        Nama Role
                    </label>
                    <input
                        id="roleNameCreate"
                        type="text"
                        value={newRoleName}
                        onChange={e => setNewRoleName(e.target.value)}
                        className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring focus:ring-blue-200"
                        placeholder="Masukkan nama role"
                    />
                </div>
            </Modal>

            {/* ===== MODAL EDIT ROLE ===== */}
            <Modal
                isOpen={isEditModalOpen}
                onClose={() => setIsEditModalOpen(false)}
                title="Edit Role"
                confirmText="Update"
                cancelText="Batal"
                onConfirm={handleUpdateRole}
                isLoading={modalLoading}
            >
                <div className="flex flex-col gap-2">
                    <label htmlFor="roleNameEdit" className="font-medium">
                        Nama Role
                    </label>
                    <input
                        id="roleNameEdit"
                        type="text"
                        value={editRoleName}
                        onChange={e => setEditRoleName(e.target.value)}
                        className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring focus:ring-blue-200"
                        placeholder="Masukkan nama role"
                    />
                </div>
            </Modal>
            
            {/* ===== MODAL DELETE ROLE ===== */}
            <Modal
                isOpen={showDeleteModal}
                onClose={() => setShowDeleteModal(false)}
                title="Konfirmasi Hapus"
                type="danger"
                confirmText="Ya, Hapus Role"
                cancelText="Batal"
                onConfirm={confirmDelete}
                isLoading={deletingId !== null}
            >
                <div className="py-2">
                    <p className="text-gray-700">
                        Apakah Anda yakin ingin menghapus role "<strong>{selectedItem?.roleName}</strong>"?
                    </p>
                </div>
            </Modal>
        </Layout>
    );
}