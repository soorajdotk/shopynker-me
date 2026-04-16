import { X, Printer, Download, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ReceiptModalProps {
    transaction: any;
    isOpen: boolean;
    onClose: () => void;
}

const ReceiptModal = ({ transaction, isOpen, onClose }: ReceiptModalProps) => {
    if (!isOpen || !transaction) return null;

    const handlePrint = () => {
        window.print();
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
            <div className="w-full max-w-[500px] bg-white rounded-[40px] shadow-2xl overflow-hidden relative animate-in zoom-in slide-in-from-bottom-4 duration-500">
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-8 right-8 text-gray-400 hover:text-gray-900 transition-colors z-20"
                >
                    <X size={24} />
                </button>

                {/* Receipt Header */}
                <div className="pt-12 pb-8 px-10 text-center bg-gray-50/50">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-green-600 mx-auto mb-6">
                        <CheckCircle2 size={32} />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900">Payment Receipt</h2>
                    <p className="text-gray-500 text-sm mt-1">Transaction ID: {transaction.transactionId}</p>
                </div>

                {/* Receipt Body */}
                <div className="px-10 py-8 space-y-8">
                    {/* Billing Info */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <span className="text-[10px] uppercase tracking-widest font-bold text-gray-400 block mb-1">DATE</span>
                            <span className="text-sm font-semibold text-gray-900">
                                {new Date(transaction.createdAt).toLocaleDateString('en-US', {
                                    month: 'long',
                                    day: 'numeric',
                                    year: 'numeric'
                                })}
                            </span>
                        </div>
                        <div className="text-right">
                            <span className="text-[10px] uppercase tracking-widest font-bold text-gray-400 block mb-1">PAYMENT METHOD</span>
                            <span className="text-sm font-semibold text-gray-900">Razorpay</span>
                        </div>
                    </div>

                    <div className="h-px bg-gray-100 w-full" />

                    {/* Items */}
                    <div className="space-y-4">
                        <span className="text-[10px] uppercase tracking-widest font-bold text-gray-400 block">ORDER SUMMARY</span>
                        <div className="flex justify-between items-center">
                            <div>
                                <p className="font-bold text-gray-900">{transaction.planName || 'Plan Subscription'}</p>
                                <p className="text-xs text-gray-500 mt-0.5">Subscription for 1 month</p>
                            </div>
                            <span className="font-bold text-gray-900">₹{transaction.amount}</span>
                        </div>
                    </div>

                    <div className="h-px bg-gray-100 w-full" />

                    {/* Totals */}
                    <div className="space-y-3 pt-2">
                        <div className="flex justify-between text-sm">
                            <span className="text-gray-500 font-medium">Subtotal</span>
                            <span className="text-gray-900 font-semibold">₹{transaction.amount}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span className="text-gray-500 font-medium">Tax (0%)</span>
                            <span className="text-gray-900 font-semibold">₹0.00</span>
                        </div>
                        <div className="flex justify-between items-center pt-3 mt-2 border-t-2 border-dashed border-gray-100">
                            <span className="text-base font-bold text-gray-900">Total Paid</span>
                            <span className="text-2xl font-black text-[#2563EB]">₹{transaction.amount}</span>
                        </div>
                    </div>
                </div>

                {/* Footer Actions */}
                <div className="p-8 bg-gray-50 flex gap-3">
                    <Button
                        onClick={handlePrint}
                        className="flex-1 h-14 border border-gray-200 bg-white text-gray-700 hover:bg-gray-50 hover:border-gray-300 font-bold rounded-2xl transition-all"
                    >
                        <Printer size={18} className="mr-2" />
                        Print PDF
                    </Button>
                    <Button
                        className="flex-1 h-14 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold rounded-2xl shadow-lg shadow-blue-900/10 transition-all active:scale-[0.98]"
                    >
                        <Download size={18} className="mr-2" />
                        Download
                    </Button>
                </div>

                {/* Bottom Graphic */}
                <div className="h-1.5 w-full bg-gradient-to-r from-[#2563EB] via-[#FFE67C] to-[#2563EB]" />
            </div>
        </div>
    );
};

export default ReceiptModal;
