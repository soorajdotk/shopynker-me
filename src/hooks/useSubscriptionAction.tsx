import { isAxiosError } from "axios";
import { toast } from "react-toastify";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  getPlans,
  getMySubscriptions,
  initiateSubscription,
  getPaymentHistory,
  requestRefund,
  cancelSubscription,
  continuePayment,
} from "../services/shop/subscription_api";

const useSubscriptionActions = (shopPublicId?: string) => {
  const queryClient = useQueryClient();

  // Query: Get all plans
  const plansQuery = useQuery({
    queryKey: ["subscription-plans"],
    queryFn: getPlans,
  });

  // Query: Get my subscriptions list
  const mySubscriptionsQuery = useQuery({
    queryKey: ["my-subscriptions", shopPublicId],
    queryFn: getMySubscriptions,
    enabled: !!shopPublicId,
  });

  // Query: Get payment history
  const historyQuery = useQuery({
    queryKey: ["payment-history", shopPublicId],
    queryFn: () => getPaymentHistory(shopPublicId!),
    enabled: !!shopPublicId,
  });

  // Mutation: Initiate subscription
  const subscribeMutation = useMutation({
    mutationFn: initiateSubscription,
    onSuccess: () => {
      toast.success("Subscription initiated");
      queryClient.invalidateQueries({ queryKey: ["my-subscriptions"] });
    },
    onError: (err) => {
      if (isAxiosError(err)) {
        const message = err.response?.data?.message || "Something went wrong";
        toast.error(message);
      } else {
        toast.error("An unknown error occurred");
      }
    },
  });

  // Mutation: Request refund
  const refundMutation = useMutation({
    mutationFn: requestRefund,
    onSuccess: () => {
      toast.success("Refund requested successfully!");
      queryClient.invalidateQueries({ queryKey: ["payment-history"] });
    },
    onError: (err) => {
      if (isAxiosError(err)) {
        const message = err.response?.data?.message || "Something went wrong";
        toast.error(message);
      } else {
        toast.error("An unknown error occurred");
      }
    },
  });

  // Mutation: Cancel Subscription
  const cancelMutation = useMutation({
    mutationFn: cancelSubscription,
    onSuccess: () => {
      toast.success("Subscription cancelled successfully!");
      queryClient.invalidateQueries({ queryKey: ["my-subscriptions"] });
    },
    onError: (err) => {
      if (isAxiosError(err)) {
        const message = err.response?.data?.message || "Something went wrong";
        toast.error(message);
      } else {
        toast.error("An unknown error occurred");
      }
    },
  });

  // Mutation: Continue Payment
  const continuePaymentMutation = useMutation({
    mutationFn: continuePayment,
    onSuccess: (data) => {
      const paymentUrl = data?.data?.shortUrl || data?.shortUrl;
      if (paymentUrl) {
        window.location.href = paymentUrl;
      }
      toast.success("Payment link generated");
      queryClient.invalidateQueries({ queryKey: ["my-subscriptions"] });
    },
    onError: (err) => {
      if (isAxiosError(err)) {
        const message = err.response?.data?.message || "Something went wrong";
        toast.error(message);
      } else {
        toast.error("An unknown error occurred");
      }
    },
  });

  return {
    // Plans
    plans: plansQuery.data?.data || [],
    plansLoading: plansQuery.isLoading,
    plansError: plansQuery.error,

    // Current active subscription (subscription object, not just the plan)
    currentPlan: (() => {
      const list: any[] = mySubscriptionsQuery.data?.data || [];
      // Return the latest active subscription
      return list.find((s) => s.status === "active") ?? null;
    })(),
    currentPlanLoading: mySubscriptionsQuery.isLoading,
    mySubscriptions: mySubscriptionsQuery.data?.data || [],

    // History
    history: (historyQuery.data?.data && historyQuery.data.data.length > 0) ? historyQuery.data.data : [
      {
        id: 1,
        transactionId: "TXN_7HW8-P2KM-9L45",
        planName: "Premium",
        amount: 599,
        status: "success",
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
      },
      {
        id: 2,
        transactionId: "TXN_B9E1-Q5RT-3V8X",
        planName: "Standard",
        amount: 299,
        status: "failed",
        createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString()
      },
      {
        id: 3,
        transactionId: "TXN_M3K2-F6JH-0A1D",
        planName: "Premium",
        amount: 599,
        status: "refunded",
        createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString()
      }
    ],
    historyLoading: historyQuery.isLoading,

    // Subscribe
    subscribe: subscribeMutation.mutate,
    subscribing: subscribeMutation.isPending,

    // Cancel Subscription
    cancelSubscription: cancelMutation.mutate,
    cancellingSubscription: cancelMutation.isPending,

    // Continue Payment
    continuePayment: continuePaymentMutation.mutate,
    continuingPayment: continuePaymentMutation.isPending,

    // Refund
    requestRefund: refundMutation.mutate,
    requestingRefund: refundMutation.isPending,
  };
};

export default useSubscriptionActions;
