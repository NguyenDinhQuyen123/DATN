"use client";

import { useState } from "react";
import { shipmentService } from "@/src/services/shipmentService";
import {
  CreateShipmentRequest,
  ShipmentSearchRequest,
  UpdateShipmentStatusRequest,
  AssignShipmentRequest,
} from "@/src/types/shipment";

export const useShipment = () => {
  const [loadingMap, setLoadingMap] = useState<Record<string, boolean>>({});
  const [error, setError] = useState<string | null>(null);

  const setLoading = (key: string, value: boolean) =>
  setLoadingMap((prev) => ({ ...prev, [key]: value }));
  const isLoading = (key: string) => loadingMap[key] ?? false;


  const getErrorMessage = (err: unknown): string => {
    if (err instanceof Error) return err.message;
    return "Something went wrong";
  };

  const createShipment = async (data: CreateShipmentRequest) => {
    try {
      setLoading("createShipment", true);
      setError(null);

      return await shipmentService.createShipment(data);
    } catch (err: unknown) {
      const message = getErrorMessage(err);
      setError(message);
      throw err;
    } finally {
        setLoading("createShipment", false);

    }
  };

  const trackShipment = async (code: string) => {
    try {
      setLoading("trackShipment", true);
      setError(null);

      return await shipmentService.trackShipment(code);
    } catch (err: unknown) {
      const message = getErrorMessage(err);
      setError(message);
      throw err;
    } finally {
      setLoading("trackShipment", false);
    }
  };

  const searchShipments = async (params: ShipmentSearchRequest) => {
    try {
      setLoading("searchShipments", true);
      setError(null);

      return await shipmentService.searchShipments(params);
    } catch (err: unknown) {
      const message = getErrorMessage(err);
      setError(message);
      throw err;
    } finally {
      setLoading("searchShipments", false);
    }
  };

  const updateStatus = async (
    id: string,
    data: UpdateShipmentStatusRequest
  ) => {
    try {
      setLoading("updateStatus", true);
      setError(null);

      return await shipmentService.updateStatus(id, data);
    } catch (err: unknown) {
      const message = getErrorMessage(err);
      setError(message);
      throw err;
    } finally {
      setLoading("updateStatus", false);
    }
  };

  const assignShipment = async (id: string, data: AssignShipmentRequest) => {
    try {
      setLoading("assignShipment", true);
      setError(null);

      return await shipmentService.assignShipment(id, data);
    } catch (err: unknown) {
      const message = getErrorMessage(err);
      setError(message);
      throw err;
    } finally {
      setLoading("assignShipment", false);
    }
  };

  const unassignShipment = async (id: string) => {
    try {
      setLoading("unassignShipment", true);
      setError(null);

      return await shipmentService.unassignShipment(id);
    } catch (err: unknown) {
      const message = getErrorMessage(err);
      setError(message);
      throw err;
    } finally {
      setLoading("unassignShipment", false);
    }
  };

  const getMyShipments = async (params: ShipmentSearchRequest) => {
    try {
      setLoading("getMyShipments", true);
      setError(null);

      return await shipmentService.getMyShipments(params);
    } catch (err: unknown) {
      const message = getErrorMessage(err);
      setError(message);
      throw err;
    } finally {
      setLoading("getMyShipments", false);
    }
  };

  const getTrackingHistory = async (shipmentId: string) => {
    try {
      setLoading("getTrackingHistory", true);
      setError(null);

      return await shipmentService.getTrackingHistory(shipmentId);
    } catch (err: unknown) {
      const message = getErrorMessage(err);
      setError(message);
      throw err;
    } finally {
        setLoading("getTrackingHistory", false);

    }
  };

  return {
    isLoading,
    error,
    createShipment,
    trackShipment,
    searchShipments,
    updateStatus,
    assignShipment,
    unassignShipment,
    getMyShipments,
    getTrackingHistory,
  };
};