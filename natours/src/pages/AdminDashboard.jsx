import { useEffect, useState } from 'react';
import { getDashboardStats } from '../api/adminApi';

function AdminDashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      const data = await getDashboardStats();

      setStats(data.data);
    };

    fetchStats();
  }, []);

  return (
    <section className="bg-primary min-h-screen px-6 pt-32 pb-20 text-white">
      <div className="mx-auto max-w-6xl">
        <h1 className="mb-8 text-4xl font-bold">Admin Dashboard</h1>

        <div className="grid gap-6 md:grid-cols-2">
          <StatCard title="Total Users" value={stats?.totalUsers || 0} />

          <StatCard title="Total Tours" value={stats?.totalTours || 0} />
        </div>
      </div>
    </section>
  );
}

function StatCard({ title, value }) {
  return (
    <div className="bg-secondary rounded-3xl p-8">
      <p className="text-white/60">{title}</p>

      <h2 className="text-tertiary mt-3 text-4xl font-bold">{value}</h2>
    </div>
  );
}

export default AdminDashboard;
