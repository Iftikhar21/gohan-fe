import { useEffect, useState } from "react";
import type { Division } from "../../types/division";
import { divisionServices } from "../../services/divisionService";
import Layout from "../../components/layout/MainLayout";
import { Loader2 } from "lucide-react";
import Modal from "../../components/common/Modal";

export default function DivisionPage() {
    const [divisions, setDivisions] = useState<Division[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    // State modal create
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [newDivisionName, setNewDivisionName] = useState("");
    const [modalLoading, setModalLoading] = useState(false);

    const [selectedItem, setSelectedItem] = useState<Division | null>(null);

    // State modal update
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [editDivisionName, setEditDivisionName] = useState("");

    // State modal delete
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [deletingId, setDeletingId] = useState<number | null>(null);


    useEffect(() => {
        const fetchDivisions = async () => {
            try {
                const data = await divisionServices.getAllDivision();
                setDivisions(data);
            } catch (err) {
                setError("Gagal memuat data divisi");
            } finally {
                setLoading(false);
            }
        };

        fetchDivisions();
    }, []);

    // ================= CREATE Division =================
    const handleCreateDivision = async () => {
        if (!newDivisionName.trim()) return;

        setModalLoading(true);
        try {
            const createdDivision = await divisionServices.createDivision(newDivisionName);
            setDivisions(prev => [...prev, createdDivision]);
            setIsCreateModalOpen(false);
            setNewDivisionName("");
        } catch (err) {
            alert("Gagal membuat divisi");
        } finally {
            setModalLoading(false);
        }
    };

    // ================= EDIT Division =================
    const openEditModal = (Division: Division) => {
        setSelectedItem(Division);
        setEditDivisionName(Division.divisionName);
        setIsEditModalOpen(true);
    };

    const handleUpdateDivision = async () => {
        if (!selectedItem || !editDivisionName.trim()) return;

        setModalLoading(true);
        try {
            const updatedDivision = await divisionServices.updateDivision(selectedItem.id, editDivisionName);
            // update state Divisions
            setDivisions(prev =>
                prev.map(r => (r.id === updatedDivision.id ? updatedDivision : r))
            );
            setIsEditModalOpen(false);
            setSelectedItem(null);
        } catch (err) {
            alert("Gagal mengupdate Division");
        } finally {
            setModalLoading(false);
        }
    };

    // ================= DELETE Division =================
    const handleDelete = async (item: Division) => {
        setSelectedItem(item);
        setShowDeleteModal(true);
    };

    const confirmDelete = async () => {
        if (!selectedItem) return;

        setDeletingId(selectedItem.id);
        try {
            await divisionServices.deleteDivision(selectedItem.id);
            setDivisions(prev => prev.filter(Division => Division.id !== selectedItem.id));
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
            <Layout title="Division Management">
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
            <Layout title="Division Management">
                <div className="flex items-center justify-center min-h-screen">
                    <div className="text-center">
                        <p>{error}</p>
                    </div>
                </div>
            </Layout>
        );
    }

    return (
        <Layout title="Division Management">
            <div className="p-4">
                <div className="flex justify-end mb-4">
                    <button
                        onClick={() => setIsCreateModalOpen(true)}
                        className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600"
                    >
                        Tambah Division
                    </button>
                </div>

                <div className="overflow-x-auto">
                    <table className="min-w-full bg-white border border-gray-200">
                        <thead>
                            <tr>
                                <th className="py-2 px-4 border-b">ID</th>
                                <th className="py-2 px-4 border-b">Nama Division</th>
                                <th className="py-2 px-4 border-b">Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            {divisions.map(Division => (
                                <tr key={Division.id}>
                                    <td className="py-2 px-4 border-b">{Division.id}</td>
                                    <td className="py-2 px-4 border-b">{Division.divisionName}</td>
                                    <td className="py-2 px-4 border-b">
                                        <button
                                            onClick={() => openEditModal(Division)}
                                            className="text-blue-500 hover:text-blue-700 mr-2"
                                        >
                                            Edit
                                        </button>
                                        <button
                                            onClick={() => handleDelete(Division)}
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

            {/* ===== MODAL CREATE Division ===== */}
            <Modal
                isOpen={isCreateModalOpen}
                onClose={() => setIsCreateModalOpen(false)}
                title="Tambah Division Baru"
                confirmText="Simpan"
                cancelText="Batal"
                onConfirm={handleCreateDivision}
                isLoading={modalLoading}
            >
                <div className="flex flex-col gap-2">
                    <label htmlFor="DivisionNameCreate" className="font-medium">
                        Nama Division
                    </label>
                    <input
                        id="DivisionNameCreate"
                        type="text"
                        value={newDivisionName}
                        onChange={e => setNewDivisionName(e.target.value)}
                        className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring focus:ring-blue-200"
                        placeholder="Masukkan nama Division"
                    />
                </div>
            </Modal>

            {/* ===== MODAL EDIT Division ===== */}
            <Modal
                isOpen={isEditModalOpen}
                onClose={() => setIsEditModalOpen(false)}
                title="Edit Division"
                confirmText="Update"
                cancelText="Batal"
                onConfirm={handleUpdateDivision}
                isLoading={modalLoading}
            >
                <div className="flex flex-col gap-2">
                    <label htmlFor="DivisionNameEdit" className="font-medium">
                        Nama Division
                    </label>
                    <input
                        id="DivisionNameEdit"
                        type="text"
                        value={editDivisionName}
                        onChange={e => setEditDivisionName(e.target.value)}
                        className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring focus:ring-blue-200"
                        placeholder="Masukkan nama Division"
                    />
                </div>
            </Modal>

            {/* ===== MODAL DELETE Division ===== */}
            <Modal
                isOpen={showDeleteModal}
                onClose={() => setShowDeleteModal(false)}
                title="Konfirmasi Hapus"
                type="danger"
                confirmText="Ya, Hapus Division"
                cancelText="Batal"
                onConfirm={confirmDelete}
                isLoading={deletingId !== null}
            >
                <div className="py-2">
                    <p className="text-gray-700">
                        Apakah Anda yakin ingin menghapus Division "<strong>{selectedItem?.divisionName}</strong>"?
                    </p>
                </div>
            </Modal>
        </Layout>
    );
}