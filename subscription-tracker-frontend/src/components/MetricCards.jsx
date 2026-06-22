import React from 'react';
import { FaWallet, FaExclamationTriangle, FaListUl, FaPauseCircle } from 'react-icons/fa';

const MetricCards = ({ metrics, currencyData }) => {
    if (!metrics) return null;

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl p-6 rounded-2xl shadow-xl border border-white/20 dark:border-slate-700/50 flex items-center justify-between hover:-translate-y-1 transition-transform group">
                <div>
                    <p className="text-sm text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider">Monthly Burn Rate</p>
                    <h3 className="text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 mt-1">
                        {currencyData?.symbol || '₹'}{( (metrics.monthlyBurnRate || 0) * (currencyData?.rate || 1) ).toFixed(2)}
                    </h3>
                </div>
                <div className="p-3.5 bg-gradient-to-tr from-blue-500 to-indigo-500 rounded-xl text-white shadow-lg shadow-blue-500/30 group-hover:scale-110 transition-transform">
                    <FaWallet className="w-6 h-6" />
                </div>
            </div>

            <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl p-6 rounded-2xl shadow-xl border border-white/20 dark:border-slate-700/50 flex items-center justify-between hover:-translate-y-1 transition-transform group">
                <div>
                    <p className="text-sm text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider">Upcoming Renewals</p>
                    <h3 className="text-3xl font-extrabold text-slate-800 dark:text-slate-100 mt-1">
                        {metrics.upcomingRenewals || 0}
                    </h3>
                </div>
                <div className="p-3.5 bg-gradient-to-tr from-amber-500 to-orange-500 rounded-xl text-white shadow-lg shadow-amber-500/30 group-hover:scale-110 transition-transform">
                    <FaExclamationTriangle className="w-6 h-6" />
                </div>
            </div>

            <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl p-6 rounded-2xl shadow-xl border border-white/20 dark:border-slate-700/50 flex items-center justify-between hover:-translate-y-1 transition-transform group">
                <div>
                    <p className="text-sm text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider">Active Subs</p>
                    <h3 className="text-3xl font-extrabold text-slate-800 dark:text-slate-100 mt-1">
                        {metrics.activeSubscriptions || 0}
                    </h3>
                </div>
                <div className="p-3.5 bg-gradient-to-tr from-emerald-500 to-teal-500 rounded-xl text-white shadow-lg shadow-teal-500/30 group-hover:scale-110 transition-transform">
                    <FaListUl className="w-6 h-6" />
                </div>
            </div>

            <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl p-6 rounded-2xl shadow-xl border border-white/20 dark:border-slate-700/50 flex items-center justify-between hover:-translate-y-1 transition-transform group">
                <div>
                    <p className="text-sm text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider">Paused</p>
                    <h3 className="text-3xl font-extrabold text-slate-800 dark:text-slate-100 mt-1">
                        {metrics.pausedSubscriptions || 0}
                    </h3>
                </div>
                <div className="p-3.5 bg-gradient-to-tr from-slate-400 to-slate-500 rounded-xl text-white shadow-lg shadow-slate-500/30 group-hover:scale-110 transition-transform">
                    <FaPauseCircle className="w-6 h-6" />
                </div>
            </div>
        </div>
    );
};

export default MetricCards;
