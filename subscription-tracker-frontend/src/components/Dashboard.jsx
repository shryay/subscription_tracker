import React, { useState, useEffect } from 'react';
import MetricCards from './MetricCards';
import SubscriptionForm from './SubscriptionForm';
import SubscriptionGrid from './SubscriptionGrid';
import { fetchDashboardMetrics, fetchSubscriptions, toggleSubscriptionStatus } from '../services/api';
import { PieChart, Pie, Cell, Tooltip as RechartsTooltip, Legend, ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid } from 'recharts';
import { FaSearch, FaInfoCircle, FaCheckCircle, FaDownload, FaFileExcel, FaFilePdf, FaFileCsv } from 'react-icons/fa';
import { format } from 'date-fns';
import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#A28CFE', '#FF66B2'];

const Dashboard = ({ currencyData }) => {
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

    const exportToExcel = () => {
        const worksheet = XLSX.utils.json_to_sheet(subscriptions.map(sub => ({
            Service: sub.serviceName,
            Category: sub.category,
            Cost: `${currencyData.symbol}${(sub.cost * currencyData.rate).toFixed(2)}`,
            'Billing Cycle': sub.billingCycle,
            Status: sub.status,
            'Renewal Date': format(new Date(sub.renewalDate), 'yyyy-MM-dd')
        })));
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, "Subscriptions");
        XLSX.writeFile(workbook, "subscriptions_export.xlsx");
    };

    const exportToPDF = () => {
        const doc = new jsPDF();
        doc.text("Subscription Report", 14, 15);
        
        const tableColumn = ["Service", "Category", "Cost", "Billing Cycle", "Status", "Renewal Date"];
        const tableRows = [];

        subscriptions.forEach(sub => {
            const rowData = [
                sub.serviceName,
                sub.category,
                `${currencyData.symbol}${(sub.cost * currencyData.rate).toFixed(2)}`,
                sub.billingCycle,
                sub.status,
                format(new Date(sub.renewalDate), 'yyyy-MM-dd')
            ];
            tableRows.push(rowData);
        });

        autoTable(doc, {
            head: [tableColumn],
            body: tableRows,
            startY: 20,
        });
        doc.save("subscriptions_export.pdf");
    };

    const pieData = metrics?.categoryBurnRate 
        ? Object.entries(metrics.categoryBurnRate).map(([name, value]) => ({ name, value }))
        : [];

    const projectionData = metrics?.monthlyProjection
        ? Object.entries(metrics.monthlyProjection).map(([name, value]) => ({ name, value }))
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
            <MetricCards metrics={metrics} currencyData={currencyData} />
            
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 md:gap-6">
                <div className="xl:col-span-2 space-y-4 md:space-y-6">
                    <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl p-4 md:p-6 rounded-2xl shadow-xl border border-white/20 dark:border-slate-700/50">
                        <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center mb-4 md:mb-6 space-y-4 xl:space-y-0">
                            <div className="flex flex-wrap items-center gap-3">
                                <h2 className="text-xl font-extrabold tracking-tight">Active Subscriptions</h2>
                                <div className="flex items-center bg-indigo-50 dark:bg-slate-900/50 rounded-lg p-1 shadow-inner border border-indigo-100/50 dark:border-slate-700/50">
                                    <button onClick={exportToCSV} className="text-xs hover:bg-white dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 px-2 py-1.5 rounded transition-all flex items-center shadow-sm" title="CSV"><FaFileCsv className="mr-1.5 text-blue-500" /> CSV</button>
                                    <button onClick={exportToExcel} className="text-xs hover:bg-white dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 px-2 py-1.5 rounded transition-all flex items-center shadow-sm" title="Excel"><FaFileExcel className="mr-1.5 text-emerald-500" /> Excel</button>
                                    <button onClick={exportToPDF} className="text-xs hover:bg-white dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 px-2 py-1.5 rounded transition-all flex items-center shadow-sm" title="PDF"><FaFilePdf className="mr-1.5 text-rose-500" /> PDF</button>
                                </div>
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
                        <SubscriptionGrid subscriptions={subscriptions} onToggle={handleToggle} currencyData={currencyData} />
                    </div>
                </div>

                <div className="space-y-4 md:space-y-6">
                    <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl p-4 md:p-6 rounded-2xl shadow-xl border border-white/20 dark:border-slate-700/50">
                        <h2 className="text-xl font-extrabold tracking-tight mb-4">Add Subscription</h2>
                        <SubscriptionForm onAdded={loadData} currencyData={currencyData} />
                    </div>

                    <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl p-4 md:p-6 rounded-2xl shadow-xl border border-white/20 dark:border-slate-700/50">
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
                                        <RechartsTooltip formatter={(value) => `${currencyData.symbol}${(value * currencyData.rate).toFixed(2)}`} />
                                        <Legend />
                                    </PieChart>
                                </ResponsiveContainer>
                            ) : (
                                <div className="flex items-center justify-center h-full text-gray-500 text-sm">No data available</div>
                            )}
                        </div>
                    </div>

                    <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl p-4 md:p-6 rounded-2xl shadow-xl border border-white/20 dark:border-slate-700/50">
                        <h2 className="text-xl font-bold mb-4 flex items-center">12-Month Projection</h2>
                        <div className="h-64">
                            {projectionData.length > 0 ? (
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={projectionData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                                        <defs>
                                            <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.8}/>
                                                <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" className="dark:stroke-slate-700" />
                                        <XAxis dataKey="name" tick={{fontSize: 10, fill: '#9ca3af'}} axisLine={false} tickLine={false} />
                                        <YAxis tick={{fontSize: 10, fill: '#9ca3af'}} axisLine={false} tickLine={false} tickFormatter={(value) => `${currencyData.symbol}${(value * currencyData.rate).toFixed(0)}`} />
                                        <RechartsTooltip formatter={(value) => `${currencyData.symbol}${(value * currencyData.rate).toFixed(2)}`} />
                                        <Area type="monotone" dataKey="value" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
                                    </AreaChart>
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
