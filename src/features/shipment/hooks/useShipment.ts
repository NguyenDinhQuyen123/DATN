"use client";

import { useState, useCallback } from "react";

import { shipmentService } from "../services/shipment.service";

import type {
  AssignShipmentRequest,
  CreateShipmentRequest,
  PaginationResponse,
  Shipment,
  ShipmentSearchRequest,
  TrackingLog,
  UpdateShipmentStatusRequest,
} from "../types/shipment.type";

export const useShipment = () => {
  const [loadingMap, setLoadingMap] = useState<
    Record<string, boolean>
  >({});

  const [error, setError] = useState<string | null>(
    null
  );

  // ====================================================
  // LOADING
  // ====================================================

  const setLoading = useCallback(
    (key: string, value: boolean) => {
      setLoadingMap((prev) => ({
        ...prev,
        [key]: value,
      }));
    },
    []
  );

  const isLoading = useCallback(
    (key: string) => {
      return loadingMap[key] ?? false;
    },
    [loadingMap]
  );

  // ====================================================
  // ERROR
  // ====================================================

  const getErrorMessage = (
    err: unknown
  ): string => {
    if (err instanceof Error) {
      return err.message;
    }

    return "Something went wrong";
  };



  const request = async <T,>(
    key: string,
    fn: () => Promise<T>
  ): Promise<T> => {
    try {
      setLoading(key, true);

      setError(null);

      return await fn();
    } catch (err: unknown) {
      const message = getErrorMessage(err);

      setError(message);

      throw err;
    } finally {
      setLoading(key, false);
    }
  };

  // CREATE SHIPMENT

  const createShipment = async (
    data: CreateShipmentRequest
  ): Promise<Shipment> => {
    return request("createShipment", () =>
      shipmentService.createShipment(data)
    );
  };

  // TRACK SHIPMENT

  const trackShipment = async (
    code: string
  ): Promise<Shipment> => {
    return request("trackShipment", () =>
      shipmentService.trackShipment(code)
    );
  };

  // GET ALL SHIPMENTS

  const getAllShipments = async (
    params?: ShipmentSearchRequest
  ): Promise<PaginationResponse<Shipment>> => {
    return request("getAllShipments", () =>
      shipmentService.getAllShipments(params)
    );
  };

  // UPDATE STATUS

  const updateStatus = async (
    id: string,
    data: UpdateShipmentStatusRequest
  ) => {
    return request("updateStatus", () =>
      shipmentService.updateStatus(id, data)
    );
  };

  // ASSIGN SHIPMENT

  const assignShipment = async (
    id: string,
    data: AssignShipmentRequest
  ) => {
    return request("assignShipment", () =>
      shipmentService.assignShipment(id, data)
    );
  };

  // ====================================================
  // UNASSIGN SHIPMENT
  // ====================================================

  const unassignShipment = async (
    id: string
  ) => {
    return request("unassignShipment", () =>
      shipmentService.unassignShipment(id)
    );
  };

  // ====================================================
  // MY SHIPMENTS
  // ====================================================

  const getMyShipments = async (
    params?: ShipmentSearchRequest
  ): Promise<PaginationResponse<Shipment>> => {
    return request("getMyShipments", () =>
      shipmentService.getMyShipments(params)
    );
  };

  // TRACKING HISTORY

  const getTrackingHistory = async (
    shipmentId: string
  ): Promise<TrackingLog[]> => {
    return request("getTrackingHistory", () =>
      shipmentService.getTrackingHistory(
        shipmentId
      )
    );
  };



  return {
    // state
    error,
    isLoading,

    // actions
    createShipment,
    trackShipment,
    getAllShipments,
    updateStatus,
    assignShipment,
    unassignShipment,
    getMyShipments,
    getTrackingHistory,
  };
};