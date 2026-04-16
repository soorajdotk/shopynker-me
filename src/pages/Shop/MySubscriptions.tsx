import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { 
  getMySubscriptions, 
  cancelSubscription, 
  continuePayment 
} from "@/services/shop/subscription_api";
import { CheckCircle, XCircle, Clock, CreditCard, X, Calendar } from "lucide-react";
import { toast } from "react-toastify";
import { Button } from "@/components/ui/button";

interface Plan {
  id: number;
  name: string;
}

interface Subscription {
  id: number;
  plan: Plan;
  razorpaySubscriptionId: string | null;
  status: "active" | "pending" | "cancelled" | "completed";
  startDate: string | null;
  endDate: string | null;
  currentStart: string | null;
  currentEnd: string | null;
  cancelledAt: string | null;
}

const MySubscriptions = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const { data, isLoading, error } = useQuery({
    queryKey: ["my-subscriptions"],
    queryFn: getMySubscriptions,
  });

  const subscriptions: Subscription[] = data?.data || [];

  // Cancel subscription mutation
  const cancelMutation = useMutation({
    mutationFn: (subId: number) => cancelSubscription(subId),
    onSuccess: () => {
      toast.success("Subscription cancelled successfully");
      queryClient.invalidateQueries({ queryKey: ["my-subscriptions"] });
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || "Failed to cancel subscription");
    },
  });

  // Continue payment mutation
  const paymentMutation = useMutation({
    mutationFn: (subId: number) => continuePayment(subId),
    onSuccess: (data) => {
      const paymentUrl = data?.data?.shortUrl || data?.shortUrl;
      if (paymentUrl) {
        window.location.href = paymentUrl;
      } else {
        toast.success("Payment link generated");
      }
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || "Failed to continue payment");
    },
  });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "active":
        return <CheckCircle className="text-green-500" size={24} />;
      case "pending":
        return <Clock className="text-yellow-500" size={24} />;
      case "cancelled":
        return <XCircle className="text-red-500" size={24} />;
      case "completed":
        return <CheckCircle className="text-blue-500" size={24} />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-700 border-green-300";
      case "pending":
        return "bg-yellow-100 text-yellow-700 border-yellow-300";
      case "cancelled":
        return "bg-red-100 text-red-700 border-red-300";
      case "completed":
        return "bg-blue-100 text-blue-700 border-blue-300";
      default:
        return "bg-gray-100 text-gray-700 border-gray-300";
    }
  };

  const formatDate = (dateString: string | null) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString();
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-red-500">Failed to load subscriptions</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 w-full px-6 py-10 max-w-6xl mx-auto">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold text-gray-900">My Subscriptions</h1>
        <p className="text-gray-500">Manage your subscription plans and payments</p>
      </div>
<div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
        <div className="bg-green-50 p-4 rounded-lg text-center">
          <p className="text-2xl font-bold text-green-600">
            {subscriptions.filter(s => s.status === "active").length}
          </p>
          <p className="text-sm text-green-700">Active</p>
        </div>
        <div className="bg-yellow-50 p-4 rounded-lg text-center">
          <p className="text-2xl font-bold text-yellow-600">
            {subscriptions.filter(s => s.status === "pending").length}
          </p>
          <p className="text-sm text-yellow-700">Pending</p>
        </div>
        <div className="bg-blue-50 p-4 rounded-lg text-center">
          <p className="text-2xl font-bold text-blue-600">
            {subscriptions.filter(s => s.status === "completed").length}
          </p>
          <p className="text-sm text-blue-700">Completed</p>
        </div>
        <div className="bg-red-50 p-4 rounded-lg text-center">
          <p className="text-2xl font-bold text-red-600">
            {subscriptions.filter(s => s.status === "cancelled").length}
          </p>
          <p className="text-sm text-red-700">Cancelled</p>
        </div>
      </div>
      {subscriptions.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 bg-gray-50 rounded-xl">
          <p className="text-gray-500 text-lg">No subscriptions found</p>
          <Button 
            className="mt-4 bg-blue-600 hover:bg-blue-700"
            onClick={() => window.location.href = "/shop/subscription"}
          >
            Browse Plans
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {subscriptions.map((sub) => (
            <div
              key={sub.id}
              className="bg-white rounded-xl border-2 border-gray-200 p-6 flex flex-col gap-4 hover:shadow-lg transition-shadow"
            >
              {/* Status Badge */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {getStatusIcon(sub.status)}
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold uppercase border ${getStatusColor(
                      sub.status
                    )}`}
                  >
                    {sub.status}
                  </span>
                </div>
                {/* {sub.razorpaySubscriptionId && (
                  <span className="text-xs text-gray-400 font-mono">
                    ID: {sub.razorpaySubscriptionId.slice(-8)}
                  </span>
                )} */}
              </div>

              {/* Plan Details */}
              <div>
                <h3 className="text-xl font-bold text-gray-900">{sub.plan.name}</h3>
                <p className="text-sm text-gray-500 mt-1">Plan ID: {sub.plan.id}</p>
              </div>

              {/* Dates */}
              <div className="flex flex-col gap-2 text-sm text-gray-600">
                {sub.startDate && (
                  <div className="flex items-center gap-2">
                    <Calendar size={14} />
                    <span className="font-semibold">Started:</span>
                    <span>{formatDate(sub.startDate)}</span>
                  </div>
                )}
                
                {sub.currentStart && sub.currentEnd && (
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                      <Calendar size={14} />
                      <span className="font-semibold">Current Period:</span>
                    </div>
                    <div className="ml-5 text-xs">
                      <p>{formatDate(sub.currentStart)} - {formatDate(sub.currentEnd)}</p>
                    </div>
                  </div>
                )}

                {sub.endDate && (
                  <div className="flex items-center gap-2">
                    <Calendar size={14} />
                    <span className="font-semibold">Ends:</span>
                    <span>{formatDate(sub.endDate)}</span>
                  </div>
                )}

                {sub.cancelledAt && (
                  <div className="flex items-center gap-2 text-red-600">
                    <X size={14} />
                    <span className="font-semibold">Cancelled:</span>
                    <span>{formatDate(sub.cancelledAt)}</span>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col gap-2 mt-auto">
                {sub.status === "pending" && (
                  <>
                    <Button
                      onClick={() => paymentMutation.mutate(sub.id)}
                      disabled={paymentMutation.isPending}
                      className="w-full bg-blue-600 hover:bg-blue-700 flex items-center justify-center gap-2"
                    >
                      <CreditCard size={16} />
                      {paymentMutation.isPending ? "Processing..." : "Continue Payment"}
                    </Button>
                    <Button
                      onClick={() => cancelMutation.mutate(sub.id)}
                      disabled={cancelMutation.isPending}
                      variant="outline"
                      className="w-full border-red-300 text-red-600 hover:bg-red-50 flex items-center justify-center gap-2"
                    >
                      <X size={16} />
                      {cancelMutation.isPending ? "Cancelling..." : "Cancel"}
                    </Button>
                  </>
                )}

                {sub.status === "active" && (
                  <Button
                    onClick={() => cancelMutation.mutate(sub.id)}
                    disabled={cancelMutation.isPending}
                    variant="outline"
                    className="w-full border-red-300 text-red-600 hover:bg-red-50 flex items-center justify-center gap-2"
                  >
                    <X size={16} />
                    {cancelMutation.isPending ? "Cancelling..." : "Cancel Subscription"}
                  </Button>
                )}

                {(sub.status === "cancelled" || sub.status === "completed") && (
                  <div className="text-center text-sm text-gray-500 py-2">
                    {sub.status === "cancelled" ? "Subscription cancelled" : "Subscription completed"}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Summary Stats */}
      {/* <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
        <div className="bg-green-50 p-4 rounded-lg text-center">
          <p className="text-2xl font-bold text-green-600">
            {subscriptions.filter(s => s.status === "active").length}
          </p>
          <p className="text-sm text-green-700">Active</p>
        </div>
        <div className="bg-yellow-50 p-4 rounded-lg text-center">
          <p className="text-2xl font-bold text-yellow-600">
            {subscriptions.filter(s => s.status === "pending").length}
          </p>
          <p className="text-sm text-yellow-700">Pending</p>
        </div>
        <div className="bg-blue-50 p-4 rounded-lg text-center">
          <p className="text-2xl font-bold text-blue-600">
            {subscriptions.filter(s => s.status === "completed").length}
          </p>
          <p className="text-sm text-blue-700">Completed</p>
        </div>
        <div className="bg-red-50 p-4 rounded-lg text-center">
          <p className="text-2xl font-bold text-red-600">
            {subscriptions.filter(s => s.status === "cancelled").length}
          </p>
          <p className="text-sm text-red-700">Cancelled</p>
        </div>
      </div> */}
    </div>
  );
};

export default MySubscriptions;
