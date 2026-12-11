import PasswordChange from "./Settings/PasswordChange";
import {
    FiShield,
    FiLock,
    FiUserCheck,
    FiServer,
    FiCheckCircle,
    FiCpu,
} from "react-icons/fi";

const Setting = () => {
    return (
        <div className="w-full  p-3 space-y-3">
            {/* Page Header Banner */}
            <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-emerald-950 rounded-3xl p-6 sm:p-8 text-white shadow-lg border border-slate-800 relative overflow-hidden">
                <div className="absolute right-0 top-0 translate-x-8 -translate-y-8 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

                <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="space-y-2">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
                            <FiShield size={13} />
                            <span>Admin Security & Preferences</span>
                        </div>
                        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                            Account Settings
                        </h1>
                        <p className="text-slate-300 text-xs sm:text-sm max-w-xl">
                            Manage your administrator account credentials, authentication security, and view system status metrics.
                        </p>
                    </div>

                    {/* Quick Security Badge */}
                    <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md px-4 py-3 rounded-2xl border border-white/10 self-start md:self-auto shrink-0">
                        <div className="w-9 h-9 rounded-xl bg-emerald-500 text-white flex items-center justify-center font-bold text-sm">
                            <FiUserCheck size={18} />
                        </div>
                        <div>
                            <div className="text-xs font-semibold text-slate-200">Admin Role Active</div>
                            <div className="text-[11px] text-emerald-400 font-medium flex items-center gap-1">
                                <FiCheckCircle size={10} />
                                <span>Session Encrypted</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Settings Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
                {/* Left 2 Cols: Security Form */}
                <div className="lg:col-span-2 space-y-3">
                    <PasswordChange />
                </div>

                {/* Right 1 Col: System & Environment Info Cards */}
                <div className="space-y-3">
                    {/* Admin Info Card */}
                    <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6">
                        <div className="flex items-center gap-3 pb-4 border-b border-slate-100 mb-4">
                            <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center border border-blue-200 shrink-0">
                                <FiLock size={18} />
                            </div>
                            <div>
                                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                                    Security Overview
                                </h4>
                                <p className="text-[11px] text-slate-500">Current authentication status</p>
                            </div>
                        </div>

                        <div className="space-y-3">
                            <div className="flex items-center justify-between text-xs py-2 border-b border-slate-100">
                                <span className="text-slate-500 font-medium">Account Access</span>
                                <span className="font-bold text-slate-800">Store Administrator</span>
                            </div>

                            <div className="flex items-center justify-between text-xs py-2 border-b border-slate-100">
                                <span className="text-slate-500 font-medium">Session Protection</span>
                                <span className="font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200 text-[10px]">
                                    JWT Active
                                </span>
                            </div>

                            <div className="flex items-center justify-between text-xs py-2">
                                <span className="text-slate-500 font-medium">Password Standard</span>
                                <span className="font-bold text-slate-700">BCrypt Hash</span>
                            </div>
                        </div>
                    </div>

                    {/* System Environment Card */}
                    <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6">
                        <div className="flex items-center gap-3 pb-4 border-b border-slate-100 mb-4">
                            <div className="w-9 h-9 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center border border-purple-200 shrink-0">
                                <FiServer size={18} />
                            </div>
                            <div>
                                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                                    System Info
                                </h4>
                                <p className="text-[11px] text-slate-500">POS Core Engine</p>
                            </div>
                        </div>

                        <div className="space-y-3">
                            <div className="flex items-center justify-between text-xs py-2 border-b border-slate-100">
                                <span className="text-slate-500 font-medium">Platform</span>
                                <span className="font-bold text-slate-800">Sisupalgarh POS Admin</span>
                            </div>

                            <div className="flex items-center justify-between text-xs py-2 border-b border-slate-100">
                                <span className="text-slate-500 font-medium">API Gateway</span>
                                <span className="font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200 text-[10px] flex items-center gap-1">
                                    <FiCpu size={10} />
                                    Connected
                                </span>
                            </div>

                            <div className="flex items-center justify-between text-xs py-2">
                                <span className="text-slate-500 font-medium">Version</span>
                                <span className="font-mono text-xs font-semibold text-slate-700">v2.4.0-stable</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Setting;
