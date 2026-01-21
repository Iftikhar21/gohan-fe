import { useEffect, useState } from "react";
import { useAuth } from "../../auth/AuthContext";
import { AlertCircle, Loader2 } from "lucide-react";
import Layout from "../../components/layout/MainLayout";

export default function DashboardPage() {
    const { user } = useAuth();
    const [currentTime, setCurrentTime] = useState(new Date());
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // Format jam dan tanggal
    const formattedTime = currentTime.toLocaleTimeString('id-ID', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });
    const formattedDate = currentTime.toLocaleDateString('id-ID', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });

    // Update setiap detik
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentTime(new Date());
        }, 1000);

        return () => clearInterval(timer);
    }, []);
    const formatNumber = (num: number) => {
        return new Intl.NumberFormat('id-ID').format(num);
    };
    // Get greeting based on time
    const getGreeting = () => {
        const hour = currentTime.getHours();
        if (hour < 12) return 'Selamat Pagi';
        if (hour < 15) return 'Selamat Siang';
        if (hour < 18) return 'Selamat Sore';
        return 'Selamat Malam';
    };

    if (loading) {
        return (
            <Layout title="Dashboard">
                <div className="flex items-center justify-center min-h-screen">
                    <div className="text-center">
                        <Loader2 className="w-12 h-12 text-blue-600 animate-spin mx-auto mb-4" />
                        <p className="text-gray-600">Memuat dashboard...</p>
                    </div>
                </div>
            </Layout>
        );
    }

    if (error) {
        return (
            <Layout title="Dashboard">
                <div className="flex items-center justify-center min-h-screen">
                    <div className="text-center">
                        <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
                        <h2 className="text-xl font-bold text-gray-800 mb-2">{error}</h2>
                        <p className="text-gray-600 mb-4">Silakan refresh halaman atau coba lagi nanti</p>
                        <button
                            onClick={() => window.location.reload()}
                            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                        >
                            Refresh
                        </button>
                    </div>
                </div>
            </Layout>
        );
    }

    return (
        <>
            <Layout title="Dashboard">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6 text-white">
                    <div className="mb-4 md:mb-0">
                        <h1 className="text-2xl md:text-3xl font-bold mb-2 text-gray-800 capitalize select-none">
                            {getGreeting()}, {user?.username || 'Admin'}!
                        </h1>
                        <p className="text-gray-600">
                            Selamat datang di dashboard SDI Ikhlas Bakti Umat
                        </p>
                    </div>
                    <div className="text-left md:text-right">
                        <div className="text-2xl md:text-3xl text-blue-600 font-bold mb-1">{formattedTime}</div>
                        <div className="text-sm md:text-base text-gray-600">{formattedDate}</div>
                    </div>
                </div>
            </Layout>
        </>
    )
}
