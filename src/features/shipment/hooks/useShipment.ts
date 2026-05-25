"use client";

import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import { shipmentService } from "../services/shipment.service";

import type {
  AssignShipmentRequest,
  CreateCheckoutReview,
  CreateShipmentRequest,
  ShipmentSearchRequest,
  UpdateShipmentStatusRequest,
} from "../types/shipment.type";
import { CashFlowResarchRequest } from "../types/cashFlow.type";

// GET ALL
export const useShipments = (params?: ShipmentSearchRequest) =>
  useQuery({
    queryKey: ["shipments", params],
    queryFn: () => shipmentService.getAllShipments(params),
  });

  // GET BY ID
export const useShipmentById = ( id?: string) => {
  return useQuery({
    queryKey: ["shipment", id],
    queryFn: () =>
      shipmentService.getShipmentById(id!),
    enabled: !!id,
  });
};

export const useCreateShipment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateShipmentRequest) =>
      shipmentService.createShipment(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["shipments"] });
    },
  });
};

// Get by trackingCode
export const useTrackShipment = (code?: string) =>
  useQuery({
    queryKey: ["shipment-track", code],
    queryFn: () => shipmentService.trackShipment(code!),
    enabled: !!code,
  });

// GET MY SHIPMENTS
export const useMyShipments = (params?: ShipmentSearchRequest) =>
  useQuery({
    queryKey: ["shipments-my", params],
    queryFn: () => shipmentService.getMyShipments(params),
  });



// TRACKING HISTORY
export const useTrackingHistory = (shipmentId?: string) =>
  useQuery({
    queryKey: ["shipment-tracking", shipmentId],
    queryFn: () => shipmentService.getTrackingHistory(shipmentId!),
    enabled: !!shipmentId,
  });


// Checkout Review
export const useCheckoutReview = (
  data: CreateCheckoutReview | null
) => {
  return useQuery({
    queryKey: ["checkout-review", data],
    queryFn: () => shipmentService.checkoutReview(data!),

    enabled: !!data, 

    staleTime: 0,
    gcTime: 0,

    refetchOnWindowFocus: false,
    retry: false,
  });
};

// UPDATE STATUS
export const useUpdateShipmentStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateShipmentStatusRequest }) =>
      shipmentService.updateStatus(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["shipments"] });
      queryClient.invalidateQueries({ queryKey: ["shipment-track", variables.id] });
    },
  });
};

// ASSIGN
export const useAssignShipment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: AssignShipmentRequest }) =>
      shipmentService.assignShipment(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["shipments"] });
    },
  });
};

// UNASSIGN
export const useUnassignShipment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => shipmentService.unassignShipment(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["shipments"] });
    },
  });
};
// Dòng tiền
export const useMyCashFlow = (params?: CashFlowResarchRequest) => {
  return useQuery({
    queryKey: ["my-cash-flow", params],
    queryFn: async () => {
      const res = await shipmentService.getMyCashFlow(params);
      return res.data; 
    },
  });
};