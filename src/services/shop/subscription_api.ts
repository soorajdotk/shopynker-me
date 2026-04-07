import apiClient from "@/lib/apiClient";

/**
 * Get all available subscription plans
 * Endpoint: GET /subscriptions/plans
 * Public - No authentication required
 */
const getPlans = async () => {
  const response = await apiClient.get("/subscriptions/plans");
  return response.data;
};

/**
 * Get current active plan for a shop
 * Endpoint: GET /subscriptions/currentPlan/:shopPublicId
 * Requires authentication
 */
const getCurrentPlan = async (shopPublicId: string) => {
  const response = await apiClient.get(
    `/subscriptions/currentPlan/${shopPublicId}`
  );
  return response.data;
};

/**
 * Get all subscriptions for a shop
 * Endpoint: GET /subscriptions
 * Requires authentication
 */
const getMySubscriptions = async () => {
  const response = await apiClient.get("/subscriptions");
  return response.data;
};

/**
 * Initiate a new subscription
 * Endpoint: POST /subscriptions/subscribe/:shopPublicId
 * Requires authentication
 * Body: { planId: number }
 */
const initiateSubscription = async ({
  shopPublicId,
  planId,
}: {
  shopPublicId: string;
  planId: number;
}) => {
  console.log("Initiating subscription request...", { shopPublicId, planId });
  const response = await apiClient.post(
    `/subscriptions/subscribe/${shopPublicId}`,
    { planId }
  );
  return response.data;
};

/**
 * Get payment history for a shop
 * Endpoint: GET /subscriptions/history/:shopPublicId
 */
const getPaymentHistory = async (shopPublicId: string) => {
  const response = await apiClient.get(
    `/subscriptions/history/${shopPublicId}`
  );
  return response.data;
};

/**
 * Cancel a subscription
 * Endpoint: PATCH /subscriptions/:subId/cancel
 * Requires authentication
 */
const cancelSubscription = async (subId: number) => {
  const response = await apiClient.patch(
    `/subscriptions/${subId}/cancel`
  );
  return response.data;
};

/**
 * Request a refund for a transaction
 * Endpoint: POST /subscriptions/refund/:transactionId
 */
const requestRefund = async (transactionId: string) => {
  const response = await apiClient.post(
    `/subscriptions/refund/${transactionId}`
  );
  return response.data;
};

/**
 * Continue payment for pending subscription
 * Endpoint: POST /subscriptions/:subId/continue-payment
 */
const continuePayment = async (subId: number) => {
  const response = await apiClient.post(
    `/subscriptions/${subId}/continue-payment`
  );
  return response.data;
};

export { 
  getPlans, 
  getCurrentPlan, 
  getMySubscriptions, 
  initiateSubscription, 
  getPaymentHistory, 
  cancelSubscription, 
  requestRefund,
  continuePayment
};
