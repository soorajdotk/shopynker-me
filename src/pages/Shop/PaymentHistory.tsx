import { useNavigate } from "react-router-dom";
import { ArrowLeft, CreditCard, Download, ExternalLink, RefreshCw, AlertCircle, CheckCircle2, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import useSubscriptionActions from "@/hooks/useSubscriptionAction";
import { useState } from "react";
import ReceiptModal from "../../components/Shop/ReceiptModal";

const PaymentHistory = () => {
    const navigate = useNavigate();
    const { user } = useAuth();
    const { history, historyLoading, requestRefund, requestingRefund } = useSubscriptionActions(user?.publicId || undefined);
    const [selectedTransaction, setSelectedTransaction] = useState<any>(null);

    const getStatusColor = (status: string) => {
        switch (status.toLowerCase()) {
            case 'success':
            case 'captured':
                return 'text-green-600 bg-green-50 border-green-100';
            case 'failed':
                return 'text-red-600 bg-red-50 border-red-100';
            case 'refunded':
                return 'text-blue-600 bg-blue-50 border-blue-100';
            case 'pending':
                return 'text-amber-600 bg-amber-50 border-amber-100';
            default:
                return 'text-gray-600 bg-gray-50 border-gray-100';
        }
    };

    const getStatusIcon = (status: string) => {
        switch (status.toLowerCase()) {
            case 'success':
            case 'captured':
                return <CheckCircle2 size={14} />;
            case 'failed':
                return <XCircle size={14} />;
            case 'refunded':
                return <RefreshCw size={14} />;
            case 'pending':
                return <AlertCircle size={14} />;
            default:
                return <AlertCircle size={14} />;
        }
    };

    return (
        <div className="px-10 max-md:px-4 bg-[#F9FAFB] min-h-screen flex flex-col gap-6 py-8">
            <div className="flex items-center gap-4">
                <Button
                    variant="ghost"
                    size="icon"
                    className="rounded-full shadow-sm bg-white"
                    onClick={() => navigate(-1)}
                >
                    <ArrowLeft size={20} />
                </Button>
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Payment History</h1>
                    <p className="text-sm text-gray-500">View and manage your transaction records</p>
                </div>
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden min-h-[400px]">
                {historyLoading ? (
                    <div className="flex flex-col items-center justify-center h-full gap-3 py-20">
                        <div className="w-10 h-10 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin" />
                        <span className="text-gray-400 font-medium">Fetching transactions...</span>
                    </div>
                ) : history.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-full py-20 text-center gap-4">
                        <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center text-gray-300">
                            <CreditCard size={32} />
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold text-gray-900">No transactions yet</h3>
                            <p className="text-gray-500 text-sm max-w-xs mx-auto">
                                When you subscribe to a plan, your payment history will appear here.
                            </p>
                        </div>
                        <Button
                            onClick={() => navigate("/shop/subscription")}
                            className="bg-[#2563EB] hover:bg-[#1D4ED8]"
                        >
                            Explore Plans
                        </Button>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-gray-50 border-b border-gray-100">
                                <tr>
                                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Transaction Details</th>
                                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Date</th>
                                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Amount</th>
                                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
                                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {history.map((tx: any) => (
                                    <tr key={tx.id} className="hover:bg-gray-50 transition-colors group">
                                        <td className="px-6 py-4">
                                            <div className="flex flex-col">
                                                <span className="font-semibold text-gray-900">{tx.planName || 'Plan Subscription'}</span>
                                                <span className="text-xs text-gray-400 font-mono tracking-tighter">ID: {tx.transactionId}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="text-sm text-gray-600">
                                                {new Date(tx.createdAt).toLocaleDateString('en-US', {
                                                    month: 'short',
                                                    day: 'numeric',
                                                    year: 'numeric'
                                                })}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="font-bold text-gray-900">₹{tx.amount}</span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className={`
                                                inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold border
                                                ${getStatusColor(tx.status)}
                                            `}>
                                                {getStatusIcon(tx.status)}
                                                {tx.status.toUpperCase()}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                    <Button
                                                        variant="ghost"
                                                        size="sm"
                                                        className="text-gray-500 hover:text-[#2563EB]"
                                                        onClick={() => setSelectedTransaction(tx)}
                                                    >
                                                        <Download size={16} className="mr-1.5" />
                                                        Receipt
                                                    </Button>
                                                {tx.status === 'pending' && (
                                                    <Button
                                                        size="sm"
                                                        className="bg-amber-500 hover:bg-amber-600 text-white"
                                                        onClick={() => navigate(`/shop/subscription/${tx.planName || tx.plan?.name}`)}
                                                    >
                                                        Pay Now
                                                    </Button>
                                                )}
                                                {tx.status === 'failed' && (
                                                    <Button
                                                        size="sm"
                                                        className="bg-red-500 hover:bg-red-600 text-white"
                                                        onClick={() => navigate(`/shop/subscription/${tx.planName || tx.plan?.name}`)}
                                                    >
                                                        Retry
                                                    </Button>
                                                )}
                                                {tx.status === 'success' && (
                                                    <Button
                                                        variant="outline"
                                                        size="sm"
                                                        className="text-gray-400 hover:text-red-500 border-gray-100"
                                                        disabled={requestingRefund}
                                                        onClick={() => requestRefund(tx.transactionId)}
                                                    >
                                                        Refund
                                                    </Button>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* Receipt Modal */}
            <ReceiptModal
                transaction={selectedTransaction}
                isOpen={!!selectedTransaction}
                onClose={() => setSelectedTransaction(null)}
            />

            <div className="bg-blue-50 rounded-2xl p-6 border border-blue-100 flex items-start gap-4">
                <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center text-[#2563EB] shrink-0">
                    <ExternalLink size={20} />
                </div>
                <div>
                    <h4 className="font-bold text-blue-900">Need a detailed VAT invoice?</h4>
                    <p className="text-sm text-blue-700 leading-relaxed mt-1">
                        Invoices for your subscription are generated automatically at the start of each billing cycle.
                        If you need custom details on your invoice, please update your billing information in Store Settings.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default PaymentHistory;
