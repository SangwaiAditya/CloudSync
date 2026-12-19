
import { useEffect, useState } from "react";
import axios from "axios";
import {
  Cloud, LayoutDashboard, Server, Activity, Settings,
  Plus, RefreshCw, Trash2, Play, Square, Cpu,
  HardDrive, MemoryStick, CheckCircle2, X
} from "lucide-react";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip
} from "recharts";

import "./index.css";

const API = "http://localhost:5000/api/servers";

function App() {
  const [servers, setServers] = useState([]);
  const [page, setPage] = useState("Dashboard");
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    name: "",
    provider: "AWS",
    region: "",
    instanceType: "t2.medium"
  });

  const fetchServers = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await axios.get(API);
      setServers(response.data.data || []);
    } catch (err) {
      setError("Unable to load servers. Check whether the backend is running.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServers();
  }, []);

  const createServer = async (e) => {
    e.preventDefault();

    try {
      setError("");

      await axios.post(API, {
        ...form,
        status: "Running",
        cpuUsage: Math.floor(Math.random() * 50) + 20,
        memoryUsage: Math.floor(Math.random() * 40) + 30,
        storageUsage: Math.floor(Math.random() * 50) + 20
      });

      setForm({
        name: "",
        provider: "AWS",
        region: "",
        instanceType: "t2.medium"
      });

      setShowForm(false);
      fetchServers();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create server.");
    }
  };

  const changeStatus = async (id, status) => {
    try {
      setError("");

      await axios.patch(
        `${API}/${id}/${status === "Running" ? "stop" : "start"}`
      );

      fetchServers();
    } catch (err) {
      setError("Unable to update server status.");
    }
  };

  const deleteServer = async (id) => {
    if (!window.confirm("Are you sure you want to delete this server?")) {
      return;
    }

    try {
      setError("");
      await axios.delete(`${API}/${id}`);
      fetchServers();
    } catch (err) {
      setError("Unable to delete server.");
    }
  };

  const totalServers = servers.length;
  const runningServers = servers.filter(
    (server) => server.status === "Running"
  ).length;

  const average = (key) =>
    totalServers
      ? Math.round(
          servers.reduce(
            (sum, server) => sum + (Number(server[key]) || 0),
            0
          ) / totalServers
        )
      : 0;

  const cpuAverage = average("cpuUsage");
  const memoryAverage = average("memoryUsage");
  const storageAverage = average("storageUsage");

  const chartData = servers.map((server) => ({
    name: server.name,
    CPU: Number(server.cpuUsage) || 0,
    Memory: Number(server.memoryUsage) || 0,
    Storage: Number(server.storageUsage) || 0
  }));

  const StatCard = ({ title, value, icon: Icon, color }) => (
    <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-400">{title}</p>
        <Icon size={22} className={color} />
      </div>
      <h2 className="mt-5 text-3xl font-bold text-white">{value}</h2>
    </div>
  );

  const ResourceChart = ({ title, dataKey, color }) => (
    <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
      <h3 className="mb-5 font-semibold text-white">{title}</h3>

      {chartData.length === 0 ? (
        <p className="py-16 text-center text-slate-400">
          No server data available.
        </p>
      ) : (
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={chartData}>
            <CartesianGrid stroke="#263449" strokeDasharray="3 3" />
            <XAxis
              dataKey="name"
              stroke="#94a3b8"
              tick={{ fontSize: 11 }}
            />
            <YAxis
              domain={[0, 100]}
              stroke="#94a3b8"
              unit="%"
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#0f172a",
                border: "1px solid #334155",
                borderRadius: "8px",
                color: "#fff"
              }}
              formatter={(value) => [`${value}%`, title]}
            />
            <Bar
              dataKey={dataKey}
              fill={color}
              radius={[5, 5, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#0b1120] text-slate-200">

      {/* Sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-slate-800 bg-[#0b1220] p-5 md:block">
        <div className="mb-12 flex items-center gap-3">
          <div className="rounded-xl bg-blue-600 p-3">
            <Cloud size={25} className="text-white" />
          </div>
          <h1 className="text-xl font-bold text-white">CloudSync</h1>
        </div>

        <p className="mb-4 text-xs uppercase text-slate-500">
          Workspace
        </p>

        {[
          { name: "Dashboard", icon: LayoutDashboard },
          { name: "Servers", icon: Server },
          { name: "Monitoring", icon: Activity },
          { name: "Settings", icon: Settings }
        ].map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.name}
              onClick={() => setPage(item.name)}
              className={`mb-2 flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left transition ${
                page === item.name
                  ? "bg-blue-600/20 text-blue-400"
                  : "text-slate-400 hover:bg-slate-800 hover:text-white"
              }`}
            >
              <Icon size={19} />
              {item.name}
            </button>
          );
        })}

        <div className="mt-16 rounded-xl border border-slate-800 bg-slate-900 p-4">
          <h3 className="font-semibold text-white">CloudSync</h3>
          <p className="mt-2 text-xs leading-5 text-slate-500">
            Infrastructure management platform
          </p>
        </div>
      </aside>

      {/* Main content */}
      <main className="min-w-0 flex-1 p-5 md:p-9">

        {/* Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="mb-2 text-sm text-slate-500">
              Cloud Infrastructure / {page}
            </p>
            <h1 className="text-3xl font-bold text-white">{page}</h1>
            <p className="mt-2 text-sm text-slate-400">
              Manage and monitor your cloud resources.
            </p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={fetchServers}
              disabled={loading}
              className="rounded-lg border border-slate-700 p-3 hover:bg-slate-800"
              title="Refresh"
            >
              <RefreshCw size={19} />
            </button>

            <button
              onClick={() => {
                setError("");
                setShowForm(true);
              }}
              className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-3 font-medium text-white hover:bg-blue-700"
            >
              <Plus size={19} />
              Add Server
            </button>
          </div>
        </div>

        {error && (
          <div className="mb-5 flex items-center justify-between rounded-lg border border-red-800 bg-red-950/40 p-3 text-sm text-red-300">
            {error}
            <button onClick={() => setError("")}>
              <X size={18} />
            </button>
          </div>
        )}

        {/* Summary cards */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total Servers"
            value={totalServers}
            icon={Server}
            color="text-blue-400"
          />
          <StatCard
            title="Running Servers"
            value={runningServers}
            icon={CheckCircle2}
            color="text-emerald-400"
          />
          <StatCard
            title="CPU Usage"
            value={`${cpuAverage}%`}
            icon={Cpu}
            color="text-purple-400"
          />
          <StatCard
            title="Memory Usage"
            value={`${memoryAverage}%`}
            icon={MemoryStick}
            color="text-orange-400"
          />
        </div>

        {/* Dashboard and Servers pages */}
        {(page === "Dashboard" || page === "Servers") && (
          <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900">

            <div className="flex items-center justify-between border-b border-slate-800 p-5">
              <div>
                <h2 className="font-semibold text-white">Cloud Servers</h2>
                <p className="mt-1 text-sm text-slate-500">
                  Your registered infrastructure
                </p>
              </div>
              <span className="text-sm text-slate-400">
                {totalServers} resources
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px] text-left text-sm">
                <thead className="bg-slate-950/40 text-slate-400">
                  <tr>
                    <th className="p-4">Server</th>
                    <th className="p-4">Provider</th>
                    <th className="p-4">Region</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">CPU</th>
                    <th className="p-4">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {servers.map((server) => (
                    <tr
                      key={server._id}
                      className="border-t border-slate-800"
                    >
                      <td className="p-4">
                        <p className="font-semibold text-white">
                          {server.name}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          {server.instanceType}
                        </p>
                      </td>

                      <td className="p-4">{server.provider}</td>
                      <td className="p-4">{server.region}</td>

                      <td className="p-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs ${
                            server.status === "Running"
                              ? "bg-emerald-500/10 text-emerald-400"
                              : "bg-slate-700 text-slate-300"
                          }`}
                        >
                          {server.status}
                        </span>
                      </td>

                      <td className="p-4">
                        {server.cpuUsage}%
                      </td>

                      <td className="p-4">
                        <div className="flex gap-3">
                          <button
                            onClick={() =>
                              changeStatus(server._id, server.status)
                            }
                            title={
                              server.status === "Running" ? "Stop" : "Start"
                            }
                            className="text-blue-400 hover:text-blue-300"
                          >
                            {server.status === "Running" ? (
                              <Square size={18} />
                            ) : (
                              <Play size={18} />
                            )}
                          </button>

                          <button
                            onClick={() => deleteServer(server._id)}
                            title="Delete"
                            className="text-red-400 hover:text-red-300"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}

                  {servers.length === 0 && (
                    <tr>
                      <td
                        colSpan="6"
                        className="p-10 text-center text-slate-400"
                      >
                        No servers found. Add your first server.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Monitoring page */}
        {page === "Monitoring" && (
          <>
            <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              <StatCard
                title="Average CPU Usage"
                value={`${cpuAverage}%`}
                icon={Cpu}
                color="text-purple-400"
              />
              <StatCard
                title="Average Memory Usage"
                value={`${memoryAverage}%`}
                icon={MemoryStick}
                color="text-orange-400"
              />
              <StatCard
                title="Average Storage Usage"
                value={`${storageAverage}%`}
                icon={HardDrive}
                color="text-blue-400"
              />
            </div>

            <div className="grid gap-5 xl:grid-cols-2">
              <ResourceChart
                title="CPU Usage by Server"
                dataKey="CPU"
                color="#a78bfa"
              />
              <ResourceChart
                title="Memory Usage by Server"
                dataKey="Memory"
                color="#fb923c"
              />
              <ResourceChart
                title="Storage Usage by Server"
                dataKey="Storage"
                color="#60a5fa"
              />
            </div>

            <div className="mt-6 rounded-xl border border-slate-800 bg-slate-900 p-5">
              <h3 className="mb-4 font-semibold text-white">
                Resource Utilization Details
              </h3>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[500px] text-left text-sm">
                  <thead className="text-slate-400">
                    <tr>
                      <th className="p-3">Server</th>
                      <th className="p-3">CPU</th>
                      <th className="p-3">Memory</th>
                      <th className="p-3">Storage</th>
                    </tr>
                  </thead>
                  <tbody>
                    {servers.map((server) => (
                      <tr
                        key={server._id}
                        className="border-t border-slate-800"
                      >
                        <td className="p-3 font-medium text-white">
                          {server.name}
                        </td>
                        <td className="p-3">{server.cpuUsage}%</td>
                        <td className="p-3">{server.memoryUsage}%</td>
                        <td className="p-3">{server.storageUsage}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="mt-4 text-xs text-slate-500">
                Monitoring values are simulated demonstration data, not live
                measurements from AWS, Azure or Google Cloud.
              </p>
            </div>
          </>
        )}

        {/* Settings page */}
        {page === "Settings" && (
          <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
            <h2 className="mb-3 font-semibold text-white">
              CloudSync Settings
            </h2>
            <p className="text-sm text-slate-400">
              CloudSync Infrastructure Management Platform
            </p>
            <p className="mt-4 text-sm text-slate-400">
              Backend API: http://localhost:5000
            </p>
            <p className="mt-2 text-sm text-slate-400">
              Database: MongoDB
            </p>
          </div>
        )}

        <p className="mt-6 text-xs text-slate-500">
          CloudSync · Cloud Resource Management Platform · Monitoring values are simulated.
        </p>
      </main>

      {/* Add Server form */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <form
            onSubmit={createServer}
            className="w-full max-w-xl rounded-xl border border-slate-700 bg-slate-900 p-6 shadow-2xl"
          >
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-xl font-semibold text-white">
                Create New Server
              </h2>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="text-slate-400 hover:text-white"
              >
                <X size={21} />
              </button>
            </div>

            <input
              required
              maxLength={50}
              placeholder="Server Name"
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
              className="mb-4 w-full rounded-lg border border-slate-700 bg-[#0b1120] p-3 text-white outline-none focus:border-blue-500"
            />

            <select
              value={form.provider}
              onChange={(e) =>
                setForm({ ...form, provider: e.target.value })
              }
              className="mb-4 w-full rounded-lg border border-slate-700 bg-[#0b1120] p-3 text-white outline-none"
            >
              <option>AWS</option>
              <option>Azure</option>
              <option>Google Cloud</option>
              <option>Other</option>
            </select>

            <input
              required
              placeholder="Region"
              value={form.region}
              onChange={(e) =>
                setForm({ ...form, region: e.target.value })
              }
              className="mb-4 w-full rounded-lg border border-slate-700 bg-[#0b1120] p-3 text-white outline-none focus:border-blue-500"
            />

            <input
              required
              placeholder="Instance Type"
              value={form.instanceType}
              onChange={(e) =>
                setForm({ ...form, instanceType: e.target.value })
              }
              className="mb-6 w-full rounded-lg border border-slate-700 bg-[#0b1120] p-3 text-white outline-none focus:border-blue-500"
            />

            <div className="flex gap-3">
              <button
                type="submit"
                className="rounded-lg bg-blue-600 px-5 py-3 font-medium text-white hover:bg-blue-700"
              >
                Create Server
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="rounded-lg border border-slate-700 px-5 py-3 text-white hover:bg-slate-800"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export default App;
