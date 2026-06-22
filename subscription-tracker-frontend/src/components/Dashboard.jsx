import React, { useState, useEffect } from 'react';
import MetricCards from './MetricCards';
import SubscriptionForm from './SubscriptionForm';
import SubscriptionGrid from './SubscriptionGrid';
import { fetchDashboardMetrics, fetchSubscriptions, toggleSubscriptionStatus } from '../services/api';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { FaSearch, FaInfoCircle, FaCheckCircle, FaDownload } from 'react-icons/fa';
import { format } from 'date-fns';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#A28CFE', '#FF66B2'];

const Dashboard = () => {
    const [metrics, setMetrics] = useState(null);
    const [subscriptions, setSubscriptions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchKeyword, setSearchKeyword] = useState('');
    const [sortBy, setSortBy] = useState('');

    const loadData = async () => {
        setLoading(true);
        try {
            const metricsData = await fetchDashboardMetrics();
            setMetrics(metricsData);
            const subsData = await fetchSubscriptions(sortBy, searchKeyword);
            setSubscriptions(subsData);
        } catch (error) {
            console.error("Error fetching data:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const delayDebounceFn = setTimeout(() => {
            loadData();
        }, 300);
        return () => clearTimeout(delayDebounceFn);
    }, [searchKeyword, sortBy]);

    const handleToggle = async (id) => {
        try {
            await toggleSubscriptionStatus(id);
            loadData();
        } catch (error) {
            console.error("Error toggling status:", error);
        }
    };

    const exportToCSV = () => {
        const headers = "Service,Category,Cost,Cycle,Status,Renewal Date\n";
        const csv = subscriptions.map(sub => 
            `"${sub.serviceName}","${sub.category}",${sub.cost},"${sub.billingCycle}","${sub.status}","${format(new Date(sub.renewalDate), 'yyyy-MM-dd')}"`
        ).join("\n");
        const blob = new Blob([headers + csv], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'subscriptions_export.csv';
        a.click();
        URL.revokeObjectURL(url);
    };

    const pieData = metrics?.categoryBurnRate 
        ? Object.entries(metrics.categoryBurnRate).map(([name, value]) => ({ name, value }))
        : [];

    if (loading && !metrics) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
            </div>
        );
    }

    return (
        <div className="space-y-4 md:space-y-6 animate-fade-in">
            <MetricCards metrics={metrics} />
            
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 md:gap-6">
                <div className="xl:col-span-2 space-y-4 md:space-y-6">
                    <div className="bg-white dark:bg-gray-800 p-4 md:p-6 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700">
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4 md:mb-6 space-y-4 md:space-y-0">
                            <div className="flex items-center space-x-3">
                                <h2 className="text-xl font-bold">Active Subscriptions</h2>
                                <button 
                                    onClick={exportToCSV}
                                    className="text-xs bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 px-3 py-1.5 rounded-lg flex items-center transition-colors font-medium shadow-sm"
                                    title="Export to CSV"
                                >
                                    <FaDownload className="mr-1.5" /> Export
                                </button>
                            </div>
                            <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-3 w-full md:w-auto">
                                <div className="relative w-full sm:w-64">
                                    <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                                    <input 
                                        type="text" 
                                        placeholder="Search by name..." 
                                        className="pl-9 pr-4 py-2 w-full border rounded-lg dark:bg-gray-700 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-gray-50 dark:bg-gray-800"
                                        value={searchKeyword}
                                        onChange={(e) => setSearchKeyword(e.target.value)}
                                    />
                                </div>
                                <select 
                                    className="border rounded-lg px-4 py-2 w-full sm:w-auto dark:bg-gray-700 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-gray-50 dark:bg-gray-800"
                                    value={sortBy}
                                    onChange={(e) => setSortBy(e.target.value)}
                                >
                                    <option value="">Default Sort</option>
                                    <option value="renewal">Nearest Renewal</option>
                                </select>
                            </div>
                        </div>
                        <SubscriptionGrid subscriptions={subscriptions} onToggle={handleToggle} />
                    </div>
                </div>

                <div className="space-y-4 md:space-y-6">
                    <div className="bg-white dark:bg-gray-800 p-4 md:p-6 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700">
                        <h2 className="text-xl font-bold mb-4">Add Subscription</h2>
                        <SubscriptionForm onAdded={loadData} />
                    </div>

                    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700">
                        <h2 className="text-xl font-bold mb-4">Spending by Category</h2>
                        <div className="h-64">
                            {pieData.length > 0 ? (
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie
                                            data={pieData}
                                            cx="50%"
                                            cy="50%"
                                            innerRadius={60}
                                            outerRadius={80}
                                            paddingAngle={5}
                                            dataKey="value"
                                        >
                                            {pieData.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                            ))}
                                        </Pie>
                                        <Tooltip formatter={(value) => `₹${value.toFixed(2)}`} />
                                        <Legend />
                                    </PieChart>
                                </ResponsiveContainer>
                            ) : (
                                <div className="flex items-center justify-center h-full text-gray-500 text-sm">No data available</div>
                            )}
                        </div>
                    </div>

                    {metrics?.insights && metrics.insights.length > 0 && (
                        <div className="bg-gradient-to-br from-blue-50 to-teal-50 dark:from-gray-800 dark:to-gray-800 p-6 rounded-xl shadow-lg border border-blue-100 dark:border-gray-700">
                            <h2 className="text-xl font-bold mb-4 flex items-center text-blue-700 dark:text-blue-400">
                                <FaInfoCircle className="w-5 h-5 mr-2" /> AI Insights
                            </h2>
                            <ul className="space-y-3">
                                {metrics.insights.map((insight, idx) => (
                                    <li key={idx} className="flex items-start text-gray-700 dark:text-gray-300">
                                        <FaCheckCircle className="w-4 h-4 text-teal-500 mr-2 flex-shrink-0 mt-1" />
                                        <span className="text-sm font-medium">{insight}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
