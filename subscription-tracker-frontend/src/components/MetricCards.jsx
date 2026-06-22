import React from 'react';
import { FaWallet, FaExclamationTriangle, FaListUl, FaPauseCircle } from 'react-icons/fa';

const MetricCards = ({ metrics }) => {
    if (!metrics) return null;

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border-l-4 border-blue-500 flex items-center justify-between hover:-translate-y-1 transition-transform">
                <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">Monthly Burn Rate</p>
                    <h3 className="text-3xl font-bold text-gray-900 dark:text-white mt-1">
                        ₹{metrics.monthlyBurnRate?.toFixed(2) || '0.00'}
                    </h3>
                </div>
                <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-full text-blue-600 dark:text-blue-300 shadow-inner">
                    <FaWallet className="w-6 h-6" />
                </div>
            </div>

            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border-l-4 border-amber-500 flex items-center justify-between hover:-translate-y-1 transition-transform">
                <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">Upcoming Renewals</p>
                    <h3 className="text-3xl font-bold text-gray-900 dark:text-white mt-1">
                        {metrics.upcomingRenewals || 0}
                    </h3>
                </div>
                <div className="p-3 bg-amber-100 dark:bg-amber-900 rounded-full text-amber-600 dark:text-amber-300 shadow-inner">
                    <FaExclamationTriangle className="w-6 h-6" />
                </div>
            </div>

            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border-l-4 border-teal-500 flex items-center justify-between hover:-translate-y-1 transition-transform">
                <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">Active Subs</p>
                    <h3 className="text-3xl font-bold text-gray-900 dark:text-white mt-1">
                        {metrics.activeSubscriptions || 0}
                    </h3>
                </div>
                <div className="p-3 bg-teal-100 dark:bg-teal-900 rounded-full text-teal-600 dark:text-teal-300 shadow-inner">
                    <FaListUl className="w-6 h-6" />
                </div>
            </div>

            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border-l-4 border-gray-400 flex items-center justify-between hover:-translate-y-1 transition-transform">
                <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">Paused</p>
                    <h3 className="text-3xl font-bold text-gray-900 dark:text-white mt-1">
                        {metrics.pausedSubscriptions || 0}
                    </h3>
                </div>
                <div className="p-3 bg-gray-200 dark:bg-gray-700 rounded-full text-gray-600 dark:text-gray-300 shadow-inner">
                    <FaPauseCircle className="w-6 h-6" />
                </div>
            </div>
        </div>
    );
};

export default MetricCards;
