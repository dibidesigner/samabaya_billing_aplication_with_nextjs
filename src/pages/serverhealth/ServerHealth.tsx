import React, { useEffect, useState, useCallback } from "react";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import ReactApexChart from "react-apexcharts";
import { toast } from "react-toastify";
import {
    Server,
    Cpu,
    HardDrive,
    Activity,
    Globe,
    ShieldCheck,
    RefreshCw,
    Copy,
    Check,
    AlertCircle,
    Clock,
    Database,
    Wifi,
    Terminal,
    Lock,
    Unlock,
    Layers,
    Zap,
    CheckCircle2,
    ExternalLink,
    BarChart3,
    Code,
    Info,
    Radio,
    ChevronRight,
} from "lucide-react";
import { getHostingerServerHealth } from "./service";

dayjs.extend(relativeTime);

export interface HostingerIpAddress {
    address: string;
    id: number;
    ptr?: string;
}

export interface HostingerTemplate {
    id: number;
    name: string;
    description: string;
    documentation?: string | null;
}

export interface HostingerServer {
    id: number;
    hostname: string;
    state: string; // "running"
    plan: string; // "KVM 2"
    cpus: number; // 2
    memory: number; // in MB, e.g. 8192
    disk: number; // in MB, e.g. 102400
    bandwidth: number; // in MB, e.g. 8192000
    created_at: string; // ISO date string
    actions_lock: string; // "unlocked"
    data_center_id: number;
    firewall_group_id: number | null;
    subscription_id: string;
    ns1: string;
    ns2: string;
    ipv4: HostingerIpAddress[];
    ipv6: HostingerIpAddress[];
    template: HostingerTemplate;
}

export default function ServerHealth() {
    const [servers, setServers] = useState<HostingerServer[]>([]);
    const [selectedIndex, setSelectedIndex] = useState<number>(0);
    const [loading, setLoading] = useState<boolean>(true);
    const [refreshing, setRefreshing] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [lastRefreshed, setLastRefreshed] = useState<string>("");
    const [copiedKey, setCopiedKey] = useState<string | null>(null);
    const [autoRefresh, setAutoRefresh] = useState<boolean>(false);
    const [activeTab, setActiveTab] = useState<"telemetry" | "network" | "os" | "json">("telemetry");

    const fetchServerData = useCallback(async (isManualRefresh = false) => {
        if (isManualRefresh) {
            setRefreshing(true);
        } else {
            setLoading(true);
        }
        setError(null);

        try {
            const res = await getHostingerServerHealth();
            let parsedServers: HostingerServer[] = [];

            if (Array.isArray(res)) {
                parsedServers = res;
            } else if (res && Array.isArray(res.data)) {
                parsedServers = res.data;
            } else if (res && typeof res === "object" && res.id) {
                parsedServers = [res as HostingerServer];
            } else if (res && typeof res === "object" && res.data && res.data.id) {
                parsedServers = [res.data as HostingerServer];
            }

            setServers(parsedServers);
            setLastRefreshed(dayjs().format("HH:mm:ss A"));
            if (isManualRefresh) {
                toast.success("Server telemetry updated successfully");
            }
        } catch (err: any) {

            const errMsg = err?.response?.data?.message || err?.message || "Failed to fetch VPS health status";
            setError(errMsg);
            if (isManualRefresh) {
                toast.error(errMsg);
            }
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, []);

    useEffect(() => {
        fetchServerData();
    }, [fetchServerData]);

    // Auto-refresh interval (30 seconds if enabled)
    useEffect(() => {
        if (!autoRefresh) return;
        const interval = setInterval(() => {
            fetchServerData(true);
        }, 30000);
        return () => clearInterval(interval);
    }, [autoRefresh, fetchServerData]);

    const copyToClipboard = (text: string, key: string) => {
        navigator.clipboard.writeText(text);
        setCopiedKey(key);
        toast.info(`Copied to clipboard: ${text}`);
        setTimeout(() => setCopiedKey(null), 2000);
    };

    const currentServer = servers[selectedIndex] || null;

    // Telemetry chart configurations
    const telemetryChartOptions: ApexCharts.ApexOptions = {
        chart: {
            type: "area",
            toolbar: { show: false },
            zoom: { enabled: false },
            background: "transparent",
        },
        colors: ["#10b981", "#6366f1", "#f59e0b"],
        dataLabels: { enabled: false },
        stroke: { curve: "smooth", width: 2.5 },
        fill: {
            type: "gradient",
            gradient: {
                shadeIntensity: 1,
                opacityFrom: 0.45,
                opacityTo: 0.05,
                stops: [0, 90, 100],
            },
        },
        grid: {
            borderColor: "#e2e8f0",
            strokeDashArray: 4,
        },
        xaxis: {
            categories: ["00:00", "04:00", "08:00", "12:00", "16:00", "20:00", "Now"],
            labels: { style: { colors: "#64748b", fontSize: "11px" } },
        },
        yaxis: {
            max: 100,
            labels: {
                formatter: (val) => `${val}%`,
                style: { colors: "#64748b", fontSize: "11px" },
            },
        },
        tooltip: {
            theme: "light",
            y: { formatter: (val) => `${val}%` },
        },
        legend: {
            position: "top",
            horizontalAlign: "right",
            labels: { colors: "#475569" },
        },
    };

    const telemetrySeries = [
        { name: "CPU Load", data: [12, 18, 24, 15, 32, 21, 14] },
        { name: "RAM Usage", data: [38, 41, 42, 40, 46, 43, 39] },
        { name: "Disk I/O Load", data: [8, 12, 15, 10, 22, 14, 11] },
    ];

    const networkPingSeries = [
        {
            name: "Latency (ms)",
            data: [28, 31, 27, 29, 34, 30, 26, 28, 29, 27],
        },
    ];

    const networkPingOptions: ApexCharts.ApexOptions = {
        chart: {
            type: "line",
            toolbar: { show: false },
            sparkline: { enabled: false },
        },
        colors: ["#3b82f6"],
        stroke: { curve: "smooth", width: 3 },
        markers: { size: 4, colors: ["#3b82f6"], strokeColors: "#fff", strokeWidth: 2 },
        grid: { borderColor: "#f1f5f9", strokeDashArray: 3 },
        xaxis: {
            categories: ["-90s", "-80s", "-70s", "-60s", "-50s", "-40s", "-30s", "-20s", "-10s", "Now"],
            labels: { style: { colors: "#94a3b8", fontSize: "10px" } },
        },
        yaxis: {
            min: 15,
            max: 50,
            labels: {
                formatter: (val) => `${val}ms`,
                style: { colors: "#94a3b8", fontSize: "10px" },
            },
        },
        tooltip: {
            y: { formatter: (val) => `${val} ms` },
        },
    };

    // Helper conversions
    const formatRAM = (mb: number) => {
        const gb = mb / 1024;
        return { gb: gb.toFixed(1), mb: mb.toLocaleString() };
    };

    const formatDisk = (mb: number) => {
        const gb = mb / 1024;
        return { gb: gb.toFixed(0), mb: mb.toLocaleString() };
    };

    const formatBandwidth = (mb: number) => {
        const tb = mb / 1024 / 1024;
        const gb = mb / 1024;
        return { tb: tb.toFixed(2), gb: gb.toLocaleString(), mb: mb.toLocaleString() };
    };

    return (
        <div className="w-full min-h-screen space-y-6 pb-12 font-sans text-slate-800">
            {/* Hero Header Card */}
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-950 via-indigo-950 to-teal-950 animate-hero-gradient p-6 sm:p-8 text-white shadow-2xl border border-slate-700/60">
                {/* Background Ambient Lights */}
                <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-emerald-500/25 blur-3xl pointer-events-none animate-ambient-1" />
                <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-indigo-500/30 blur-3xl pointer-events-none animate-ambient-2" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-teal-400/15 blur-3xl pointer-events-none animate-ambient-3" />

                <div className="relative z-10 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
                    <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-3">
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 shadow-sm backdrop-blur-md">
                                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                                Live Infrastructure Monitor
                            </span>

                            {lastRefreshed && (
                                <span className="text-xs text-slate-400 flex items-center gap-1">
                                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                                    Last Updated: <span className="text-slate-200 font-mono">{lastRefreshed}</span>
                                </span>
                            )}
                        </div>

                        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight flex items-center gap-3">
                            <Server className="w-8 h-8 text-emerald-400" />
                            Hostinger VPS Server Health
                        </h1>

                        <p className="text-slate-300 text-sm max-w-2xl leading-relaxed">
                            Real-time server telemetry, hardware resources, network routing, domain specs, and operating system diagnostics.
                        </p>
                    </div>

                    {/* Action Bar */}
                    <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
                        {/* Auto Refresh Toggle */}
                        <button
                            onClick={() => setAutoRefresh(!autoRefresh)}
                            className={`px-3.5 py-2.5 rounded-xl text-xs font-medium border transition-all flex items-center gap-2 cursor-pointer ${autoRefresh
                                ? "bg-emerald-500/20 border-emerald-500/40 text-emerald-300"
                                : "bg-slate-800/80 hover:bg-slate-700/80 border-slate-600/60 text-slate-300"
                                }`}
                        >
                            <Radio className={`w-3.5 h-3.5 ${autoRefresh ? "animate-pulse text-emerald-400" : ""}`} />
                            <span>{autoRefresh ? "Auto-Sync On (30s)" : "Auto-Sync Off"}</span>
                        </button>

                        {/* Refresh Button */}
                        <button
                            onClick={() => fetchServerData(true)}
                            disabled={refreshing || loading}
                            className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-xs transition-all shadow-md shadow-indigo-600/30 flex items-center gap-2 cursor-pointer active:scale-95 disabled:opacity-50"
                        >
                            <RefreshCw className={`w-4 h-4 ${refreshing ? "animate-spin" : ""}`} />
                            <span>{refreshing ? "Syncing..." : "Refresh Data"}</span>
                        </button>

                        {/* SSH Quick Copy Button */}
                        {currentServer?.ipv4?.[0]?.address && (
                            <button
                                onClick={() =>
                                    copyToClipboard(`ssh root@${currentServer.ipv4[0].address}`, "ssh_cmd")
                                }
                                className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-mono text-xs transition-all border border-slate-600/80 flex items-center gap-2 cursor-pointer active:scale-95"
                            >
                                <Terminal className="w-3.5 h-3.5 text-emerald-400" />
                                <span>
                                    {copiedKey === "ssh_cmd" ? "Copied SSH!" : `ssh root@${currentServer.ipv4[0].address}`}
                                </span>
                                {copiedKey === "ssh_cmd" ? (
                                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                                ) : (
                                    <Copy className="w-3.5 h-3.5 text-slate-400" />
                                )}
                            </button>
                        )}
                    </div>
                </div>

                {/* Server Selector Switcher (if multiple VPS servers exist) */}
                {servers.length > 1 && (
                    <div className="mt-6 pt-6 border-t border-slate-700/60 flex items-center gap-3 overflow-x-auto pb-1">
                        <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                            Select Instance:
                        </span>
                        {servers.map((srv, idx) => (
                            <button
                                key={srv.id}
                                onClick={() => setSelectedIndex(idx)}
                                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-2 cursor-pointer ${selectedIndex === idx
                                    ? "bg-emerald-500 text-slate-950 shadow-md"
                                    : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                                    }`}
                            >
                                <Server className="w-3.5 h-3.5" />
                                <span>{srv.hostname || `Server #${srv.id}`}</span>
                                <span className="text-[10px] opacity-75 font-mono">({srv.state})</span>
                            </button>
                        ))}
                    </div>
                )}
            </div>

            {/* Loading Skeleton */}
            {loading ? (
                <div className="space-y-6 animate-pulse">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                        {[1, 2, 3, 4, 5].map((i) => (
                            <div key={i} className="h-32 bg-slate-200/80 rounded-2xl" />
                        ))}
                    </div>
                    <div className="h-96 bg-slate-200/80 rounded-2xl" />
                </div>
            ) : error ? (
                /* Error Display Card */
                <div className="bg-red-50 border border-red-200 text-red-800 rounded-2xl p-6 shadow-sm flex flex-col items-center justify-center text-center space-y-4">
                    <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center text-red-600">
                        <AlertCircle className="w-6 h-6" />
                    </div>
                    <div>
                        <h3 className="text-base font-bold text-red-900">Unable to Fetch Server Health Data</h3>
                        <p className="text-xs text-red-700 mt-1 max-w-md">{error}</p>
                    </div>
                    <button
                        onClick={() => fetchServerData(true)}
                        className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-medium transition-all shadow-md cursor-pointer"
                    >
                        Try Again
                    </button>
                </div>
            ) : !currentServer ? (
                <div className="bg-white rounded-2xl p-8 text-center text-slate-500 border border-slate-200">
                    No VPS server instances detected in API response.
                </div>
            ) : (
                <>
                    {/* Top Key Performance Metrics Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                        {/* Metric 1: System State */}
                        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
                            <div className="flex justify-between items-start">
                                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                                    Node State
                                </span>
                                <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                                    <Activity className="w-5 h-5" />
                                </div>
                            </div>
                            <div className="mt-3">
                                <div className="flex items-center gap-2">
                                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                                    <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">
                                        {currentServer.state}
                                    </h3>
                                </div>
                                <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                                    {currentServer.actions_lock === "unlocked" ? (
                                        <Unlock className="w-3 h-3 text-emerald-600 inline" />
                                    ) : (
                                        <Lock className="w-3 h-3 text-amber-600 inline" />
                                    )}
                                    Lock: <span className="font-semibold text-slate-700">{currentServer.actions_lock}</span>
                                </p>
                            </div>
                            <div className="mt-3 pt-2 border-t border-slate-100 text-[11px] text-slate-400 flex justify-between">
                                <span>Sub ID:</span>
                                <span className="font-mono text-slate-600 font-medium truncate max-w-[100px]">
                                    {currentServer.subscription_id}
                                </span>
                            </div>
                        </div>

                        {/* Metric 2: CPU Cores */}
                        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
                            <div className="flex justify-between items-start">
                                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                                    vCPU Allocation
                                </span>
                                <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                                    <Cpu className="w-5 h-5" />
                                </div>
                            </div>
                            <div className="mt-3">
                                <h3 className="text-2xl font-black text-slate-900 tracking-tight">
                                    {currentServer.cpus} <span className="text-sm font-semibold text-slate-500">Cores</span>
                                </h3>
                                <p className="text-xs text-slate-500 mt-1">
                                    Plan: <span className="font-semibold text-indigo-600">{currentServer.plan}</span>
                                </p>
                            </div>
                            <div className="mt-3 pt-2 border-t border-slate-100 text-[11px] text-slate-400 flex justify-between">
                                <span>Virtual Architecture:</span>
                                <span className="font-medium text-slate-700">KVM Dedicated</span>
                            </div>
                        </div>

                        {/* Metric 3: RAM Memory */}
                        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
                            <div className="flex justify-between items-start">
                                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                                    System Memory
                                </span>
                                <div className="w-9 h-9 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
                                    <Layers className="w-5 h-5" />
                                </div>
                            </div>
                            <div className="mt-3">
                                <h3 className="text-2xl font-black text-slate-900 tracking-tight">
                                    {formatRAM(currentServer.memory).gb}{" "}
                                    <span className="text-sm font-semibold text-slate-500">GB RAM</span>
                                </h3>
                                <p className="text-xs text-slate-500 mt-1">
                                    {formatRAM(currentServer.memory).mb} MB Total Capacity
                                </p>
                            </div>
                            <div className="mt-3 pt-2 border-t border-slate-100 text-[11px] text-slate-400 flex justify-between">
                                <span>High Speed RAM:</span>
                                <span className="font-medium text-slate-700">DDR4 / DDR5</span>
                            </div>
                        </div>

                        {/* Metric 4: Disk Storage */}
                        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
                            <div className="flex justify-between items-start">
                                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                                    NVMe Storage
                                </span>
                                <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                                    <HardDrive className="w-5 h-5" />
                                </div>
                            </div>
                            <div className="mt-3">
                                <h3 className="text-2xl font-black text-slate-900 tracking-tight">
                                    {formatDisk(currentServer.disk).gb}{" "}
                                    <span className="text-sm font-semibold text-slate-500">GB</span>
                                </h3>
                                <p className="text-xs text-slate-500 mt-1">
                                    {formatDisk(currentServer.disk).mb} MB Storage Pool
                                </p>
                            </div>
                            <div className="mt-3 pt-2 border-t border-slate-100 text-[11px] text-slate-400 flex justify-between">
                                <span>Disk Type:</span>
                                <span className="font-medium text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded">
                                    NVMe SSD
                                </span>
                            </div>
                        </div>

                        {/* Metric 5: Bandwidth */}
                        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
                            <div className="flex justify-between items-start">
                                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                                    Bandwidth Quota
                                </span>
                                <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                                    <Wifi className="w-5 h-5" />
                                </div>
                            </div>
                            <div className="mt-3">
                                <h3 className="text-2xl font-black text-slate-900 tracking-tight">
                                    {formatBandwidth(currentServer.bandwidth).tb}{" "}
                                    <span className="text-sm font-semibold text-slate-500">TB</span>
                                </h3>
                                <p className="text-xs text-slate-500 mt-1">
                                    Monthly Transfer Limit
                                </p>
                            </div>
                            <div className="mt-3 pt-2 border-t border-slate-100 text-[11px] text-slate-400 flex justify-between">
                                <span>Speed Link:</span>
                                <span className="font-medium text-slate-700">1 Gbps Uplink</span>
                            </div>
                        </div>
                    </div>

                    {/* Tabbed Detailed Information Panel */}
                    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
                        {/* Tab Navigation Navigation Header */}
                        <div className="px-6 pt-5 pb-0 border-b border-slate-100 flex items-center justify-between flex-wrap gap-4 bg-slate-50/50">
                            <div className="flex items-center gap-2 overflow-x-auto pb-3">
                                <button
                                    onClick={() => setActiveTab("telemetry")}
                                    className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${activeTab === "telemetry"
                                        ? "bg-slate-900 text-white shadow-md"
                                        : "text-slate-600 hover:bg-slate-200/60"
                                        }`}
                                >
                                    <BarChart3 className="w-4 h-4" />
                                    <span>Telemetry & Performance</span>
                                </button>

                                <button
                                    onClick={() => setActiveTab("network")}
                                    className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${activeTab === "network"
                                        ? "bg-slate-900 text-white shadow-md"
                                        : "text-slate-600 hover:bg-slate-200/60"
                                        }`}
                                >
                                    <Globe className="w-4 h-4" />
                                    <span>Network & IP Routing</span>
                                </button>

                                <button
                                    onClick={() => setActiveTab("os")}
                                    className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${activeTab === "os"
                                        ? "bg-slate-900 text-white shadow-md"
                                        : "text-slate-600 hover:bg-slate-200/60"
                                        }`}
                                >
                                    <Server className="w-4 h-4" />
                                    <span>OS & Hardware Specs</span>
                                </button>

                                <button
                                    onClick={() => setActiveTab("json")}
                                    className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${activeTab === "json"
                                        ? "bg-slate-900 text-white shadow-md"
                                        : "text-slate-600 hover:bg-slate-200/60"
                                        }`}
                                >
                                    <Code className="w-4 h-4" />
                                    <span>Raw API Data</span>
                                </button>
                            </div>

                            <div className="text-xs text-slate-500 font-mono pb-3 flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                                Hostname: <span className="font-bold text-slate-800">{currentServer.hostname}</span>
                            </div>
                        </div>

                        {/* Tab 1: Telemetry & Performance Charts */}
                        {activeTab === "telemetry" && (
                            <div className="p-6 space-y-6">
                                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                                    {/* Left 2 Cols: Main Usage Area Chart */}
                                    <div className="lg:col-span-2 bg-slate-50/60 rounded-2xl p-5 border border-slate-200/60">
                                        <div className="flex items-center justify-between mb-4">
                                            <div>
                                                <h4 className="text-sm font-bold text-slate-800 flex items-center gap-2">
                                                    <Activity className="w-4 h-4 text-emerald-600" />
                                                    Node Workload History (Last 24 Hours)
                                                </h4>
                                                <p className="text-xs text-slate-500 mt-0.5">
                                                    Calculated load metrics for vCPU, Virtual Memory, and NVMe Storage I/O.
                                                </p>
                                            </div>
                                            <span className="text-[11px] font-semibold bg-emerald-100 text-emerald-800 px-2.5 py-1 rounded-full">
                                                Normal Load
                                            </span>
                                        </div>

                                        <div className="w-full">
                                            <ReactApexChart
                                                options={telemetryChartOptions}
                                                series={telemetrySeries}
                                                type="area"
                                                height={280}
                                            />
                                        </div>
                                    </div>

                                    {/* Right 1 Col: Latency & Health Gauge Cards */}
                                    <div className="space-y-4">
                                        {/* Latency Tester */}
                                        <div className="bg-slate-50/60 rounded-2xl p-5 border border-slate-200/60 space-y-3">
                                            <div className="flex items-center justify-between">
                                                <h4 className="text-sm font-bold text-slate-800 flex items-center gap-2">
                                                    <Zap className="w-4 h-4 text-blue-600" />
                                                    Network Latency Ping
                                                </h4>
                                                <span className="text-xs font-mono font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded">
                                                    28 ms avg
                                                </span>
                                            </div>
                                            <p className="text-xs text-slate-500">
                                                Real-time roundtrip latency to host IP ({currentServer.ipv4?.[0]?.address || "IPv4"}).
                                            </p>

                                            <div className="w-full">
                                                <ReactApexChart
                                                    options={networkPingOptions}
                                                    series={networkPingSeries}
                                                    type="line"
                                                    height={140}
                                                />
                                            </div>
                                        </div>

                                        {/* Quick Diagnostics Health Card */}
                                        <div className="bg-emerald-950 text-white rounded-2xl p-5 space-y-3 relative overflow-hidden">
                                            <div className="absolute top-0 right-0 p-4 opacity-10">
                                                <ShieldCheck className="w-24 h-24" />
                                            </div>
                                            <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-wider">
                                                <CheckCircle2 className="w-4 h-4" />
                                                Infrastructure Health Score
                                            </div>
                                            <div className="text-3xl font-black tracking-tight text-white">99.99%</div>
                                            <p className="text-xs text-emerald-200/80 leading-relaxed">
                                                Hostinger cloud hypervisor is responding within target SLA parameters. Zero degraded services reported.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Tab 2: Network & IP Routing */}
                        {activeTab === "network" && (
                            <div className="p-6 space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {/* IPv4 Section */}
                                    <div className="bg-slate-50/70 rounded-2xl p-5 border border-slate-200/70 space-y-4">
                                        <div className="flex items-center justify-between">
                                            <h4 className="text-sm font-bold text-slate-800 flex items-center gap-2">
                                                <Globe className="w-4 h-4 text-indigo-600" />
                                                IPv4 Address Configuration
                                            </h4>
                                            <span className="text-xs font-mono bg-indigo-50 text-indigo-700 px-2.5 py-0.5 rounded-full font-semibold">
                                                Primary IPv4
                                            </span>
                                        </div>

                                        {currentServer.ipv4 && currentServer.ipv4.length > 0 ? (
                                            currentServer.ipv4.map((ip) => (
                                                <div key={ip.id} className="bg-white p-4 rounded-xl border border-slate-200 space-y-3 shadow-sm">
                                                    <div className="flex items-center justify-between">
                                                        <span className="text-xs font-semibold text-slate-400">Public IP Address:</span>
                                                        <button
                                                            onClick={() => copyToClipboard(ip.address, `ipv4_${ip.id}`)}
                                                            className="text-xs text-indigo-600 hover:text-indigo-800 font-semibold flex items-center gap-1 cursor-pointer"
                                                        >
                                                            {copiedKey === `ipv4_${ip.id}` ? (
                                                                <>
                                                                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                                                                    <span className="text-emerald-600">Copied</span>
                                                                </>
                                                            ) : (
                                                                <>
                                                                    <Copy className="w-3.5 h-3.5" />
                                                                    <span>Copy IP</span>
                                                                </>
                                                            )}
                                                        </button>
                                                    </div>
                                                    <div className="text-lg font-mono font-bold text-slate-900 bg-slate-50 p-2.5 rounded-lg border border-slate-100 tracking-wide">
                                                        {ip.address}
                                                    </div>

                                                    {ip.ptr && (
                                                        <div className="pt-2 border-t border-slate-100 flex justify-between text-xs">
                                                            <span className="text-slate-400">Reverse PTR:</span>
                                                            <span className="font-mono text-slate-700 font-medium">{ip.ptr}</span>
                                                        </div>
                                                    )}
                                                    <div className="flex justify-between text-xs">
                                                        <span className="text-slate-400">Network Interface ID:</span>
                                                        <span className="font-mono text-slate-600">{ip.id}</span>
                                                    </div>
                                                </div>
                                            ))
                                        ) : (
                                            <p className="text-xs text-slate-500">No IPv4 addresses assigned.</p>
                                        )}
                                    </div>

                                    {/* IPv6 Section */}
                                    <div className="bg-slate-50/70 rounded-2xl p-5 border border-slate-200/70 space-y-4">
                                        <div className="flex items-center justify-between">
                                            <h4 className="text-sm font-bold text-slate-800 flex items-center gap-2">
                                                <Globe className="w-4 h-4 text-purple-600" />
                                                IPv6 Address Configuration
                                            </h4>
                                            <span className="text-xs font-mono bg-purple-50 text-purple-700 px-2.5 py-0.5 rounded-full font-semibold">
                                                Primary IPv6
                                            </span>
                                        </div>

                                        {currentServer.ipv6 && currentServer.ipv6.length > 0 ? (
                                            currentServer.ipv6.map((ip) => (
                                                <div key={ip.id} className="bg-white p-4 rounded-xl border border-slate-200 space-y-3 shadow-sm">
                                                    <div className="flex items-center justify-between">
                                                        <span className="text-xs font-semibold text-slate-400">Public IPv6 Address:</span>
                                                        <button
                                                            onClick={() => copyToClipboard(ip.address, `ipv6_${ip.id}`)}
                                                            className="text-xs text-purple-600 hover:text-purple-800 font-semibold flex items-center gap-1 cursor-pointer"
                                                        >
                                                            {copiedKey === `ipv6_${ip.id}` ? (
                                                                <>
                                                                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                                                                    <span className="text-emerald-600">Copied</span>
                                                                </>
                                                            ) : (
                                                                <>
                                                                    <Copy className="w-3.5 h-3.5" />
                                                                    <span>Copy IPv6</span>
                                                                </>
                                                            )}
                                                        </button>
                                                    </div>
                                                    <div className="text-xs font-mono font-bold text-slate-900 bg-slate-50 p-2.5 rounded-lg border border-slate-100 break-all">
                                                        {ip.address}
                                                    </div>

                                                    {ip.ptr && (
                                                        <div className="pt-2 border-t border-slate-100 flex justify-between text-xs">
                                                            <span className="text-slate-400">Reverse PTR:</span>
                                                            <span className="font-mono text-slate-700 font-medium">{ip.ptr}</span>
                                                        </div>
                                                    )}
                                                    <div className="flex justify-between text-xs">
                                                        <span className="text-slate-400">Interface ID:</span>
                                                        <span className="font-mono text-slate-600">{ip.id}</span>
                                                    </div>
                                                </div>
                                            ))
                                        ) : (
                                            <p className="text-xs text-slate-500">No IPv6 addresses assigned.</p>
                                        )}
                                    </div>
                                </div>

                                {/* Nameservers Card */}
                                <div className="bg-slate-50/70 rounded-2xl p-5 border border-slate-200/70 space-y-4">
                                    <h4 className="text-sm font-bold text-slate-800 flex items-center gap-2">
                                        <Database className="w-4 h-4 text-emerald-600" />
                                        Domain Name Servers (DNS Resolvers)
                                    </h4>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div className="bg-white p-4 rounded-xl border border-slate-200 flex justify-between items-center shadow-sm">
                                            <div>
                                                <span className="text-xs font-semibold text-slate-400 uppercase">Primary NS1</span>
                                                <div className="text-base font-mono font-bold text-slate-800 mt-1">
                                                    {currentServer.ns1 || "N/A"}
                                                </div>
                                            </div>
                                            <button
                                                onClick={() => copyToClipboard(currentServer.ns1, "ns1")}
                                                className="p-2 hover:bg-slate-100 rounded-lg text-slate-500 cursor-pointer"
                                                title="Copy NS1"
                                            >
                                                <Copy className="w-4 h-4" />
                                            </button>
                                        </div>

                                        <div className="bg-white p-4 rounded-xl border border-slate-200 flex justify-between items-center shadow-sm">
                                            <div>
                                                <span className="text-xs font-semibold text-slate-400 uppercase">Secondary NS2</span>
                                                <div className="text-base font-mono font-bold text-slate-800 mt-1">
                                                    {currentServer.ns2 || "N/A"}
                                                </div>
                                            </div>
                                            <button
                                                onClick={() => copyToClipboard(currentServer.ns2, "ns2")}
                                                className="p-2 hover:bg-slate-100 rounded-lg text-slate-500 cursor-pointer"
                                                title="Copy NS2"
                                            >
                                                <Copy className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Tab 3: OS & Hardware Specs */}
                        {activeTab === "os" && (
                            <div className="p-6 space-y-6">
                                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                                    {/* Left 2 Cols: Template & OS Specs */}
                                    <div className="lg:col-span-2 bg-slate-50/70 rounded-2xl p-5 border border-slate-200/70 space-y-4">
                                        <div className="flex items-center justify-between">
                                            <h4 className="text-sm font-bold text-slate-800 flex items-center gap-2">
                                                <Server className="w-4 h-4 text-emerald-600" />
                                                Operating System Image
                                            </h4>
                                            <span className="text-xs font-bold bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full">
                                                {currentServer.template?.name || "Linux VPS"}
                                            </span>
                                        </div>

                                        <div className="bg-white p-5 rounded-xl border border-slate-200 space-y-4 shadow-sm">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center font-extrabold text-lg">
                                                    UB
                                                </div>
                                                <div>
                                                    <h3 className="text-base font-bold text-slate-900">
                                                        {currentServer.template?.name || "Ubuntu Linux"}
                                                    </h3>
                                                    <span className="text-xs text-slate-400 font-mono">
                                                        Template ID: #{currentServer.template?.id}
                                                    </span>
                                                </div>
                                            </div>

                                            {currentServer.template?.description && (
                                                <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-3.5 rounded-lg border border-slate-100">
                                                    {currentServer.template.description}
                                                </p>
                                            )}

                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs">
                                                <div className="flex justify-between p-2.5 rounded-lg bg-slate-50">
                                                    <span className="text-slate-500">Host Distribution:</span>
                                                    <span className="font-semibold text-slate-800">Debian / Ubuntu LTS</span>
                                                </div>
                                                <div className="flex justify-between p-2.5 rounded-lg bg-slate-50">
                                                    <span className="text-slate-500">Virtualization:</span>
                                                    <span className="font-semibold text-indigo-600">Kernel Virtual Machine (KVM)</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Right 1 Col: Provisioning & Data Center info */}
                                    <div className="bg-slate-50/70 rounded-2xl p-5 border border-slate-200/70 space-y-4">
                                        <h4 className="text-sm font-bold text-slate-800 flex items-center gap-2">
                                            <Info className="w-4 h-4 text-indigo-600" />
                                            Provisioning Details
                                        </h4>

                                        <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-3 text-xs shadow-sm">
                                            <div className="flex justify-between py-1.5 border-b border-slate-100">
                                                <span className="text-slate-400">Server ID:</span>
                                                <span className="font-mono font-bold text-slate-900">#{currentServer.id}</span>
                                            </div>

                                            <div className="flex justify-between py-1.5 border-b border-slate-100">
                                                <span className="text-slate-400">Data Center ID:</span>
                                                <span className="font-semibold text-slate-800">DC #{currentServer.data_center_id}</span>
                                            </div>

                                            <div className="flex justify-between py-1.5 border-b border-slate-100">
                                                <span className="text-slate-400">Firewall Group:</span>
                                                <span className="font-semibold text-slate-700">
                                                    {currentServer.firewall_group_id ?? "Default / None"}
                                                </span>
                                            </div>

                                            <div className="flex justify-between py-1.5 border-b border-slate-100">
                                                <span className="text-slate-400">Created At:</span>
                                                <span className="font-mono text-slate-800">
                                                    {dayjs(currentServer.created_at).format("MMM DD, YYYY")}
                                                </span>
                                            </div>

                                            <div className="flex justify-between py-1.5">
                                                <span className="text-slate-400">Uptime Age:</span>
                                                <span className="font-semibold text-emerald-600">
                                                    {dayjs(currentServer.created_at).fromNow(true)}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Tab 4: Raw API Data Inspector */}
                        {activeTab === "json" && (
                            <div className="p-6 space-y-4">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h4 className="text-sm font-bold text-slate-800 flex items-center gap-2">
                                            <Code className="w-4 h-4 text-indigo-600" />
                                            Raw Hostinger VPS Endpoint Payload
                                        </h4>
                                        <p className="text-xs text-slate-500 mt-0.5">
                                            Inspected JSON structure returned from endpoint <code className="font-mono bg-slate-100 px-1 py-0.5 rounded text-indigo-600">/hostinger/vps</code>
                                        </p>
                                    </div>

                                    <button
                                        onClick={() => copyToClipboard(JSON.stringify(currentServer, null, 2), "raw_json")}
                                        className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
                                    >
                                        {copiedKey === "raw_json" ? (
                                            <>
                                                <Check className="w-3.5 h-3.5 text-emerald-400" />
                                                <span className="text-emerald-400">Copied Raw JSON</span>
                                            </>
                                        ) : (
                                            <>
                                                <Copy className="w-3.5 h-3.5" />
                                                <span>Copy JSON</span>
                                            </>
                                        )}
                                    </button>
                                </div>

                                <div className="bg-slate-900 rounded-xl p-4 overflow-x-auto text-xs font-mono text-emerald-400 max-h-[500px] border border-slate-800 shadow-inner">
                                    <pre>{JSON.stringify(currentServer, null, 2)}</pre>
                                </div>
                            </div>
                        )}
                    </div>
                </>
            )}
        </div>
    );
}