"use client";

import { useCallback, useState } from "react";
import { postOfficeService } from "@/src/services/postOfficeService";
import type {
  PostOffice,
  GetPostOfficesParams,
  GetNearbyPostOfficesParams,
} from "@/src/types/postOffice";

type ApiError = { message?: string };

export const usePostOffice = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getAll = useCallback(async (params?: GetPostOfficesParams) => {
  setLoading(true);
  setError(null);
  try {
    const res = await postOfficeService.getAll(params);
    return res.data; 
  } catch (err: unknown) {
    const e = err as ApiError;
    setError(e.message || "Failed to fetch post offices");
    throw err;
  } finally {
    setLoading(false);
  }
}, []);

  const getById = useCallback(async (id: string): Promise<PostOffice> => {
    setLoading(true);
    setError(null);
    try {
      return await postOfficeService.getById(id);
    } catch (err: unknown) {
      const e = err as ApiError;
      setError(e.message || "Failed to fetch post office");
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const getNearby = useCallback(async (params: GetNearbyPostOfficesParams) => {
    setLoading(true);
    setError(null);
    try {
      return await postOfficeService.getNearby(params);
    } catch (err: unknown) {
      const e = err as ApiError;
      setError(e.message || "Failed to fetch nearby post offices");
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const create = useCallback(async (data: Partial<PostOffice>) => {
    setLoading(true);
    setError(null);
    try {
      return await postOfficeService.create(data);
    } catch (err: unknown) {
      const e = err as ApiError;
      setError(e.message || "Failed to create post office");
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const update = useCallback(async (id: string, data: Partial<PostOffice>) => {
    setLoading(true);
    setError(null);
    try {
      return await postOfficeService.update(id, data);
    } catch (err: unknown) {
      const e = err as ApiError;
      setError(e.message || "Failed to update post office");
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const remove = useCallback(async (id: string) => {
    setLoading(true);
    setError(null);
    try {
      return await postOfficeService.delete(id);
    } catch (err: unknown) {
      const e = err as ApiError;
      setError(e.message || "Failed to delete post office");
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { loading, error, getAll, getById, getNearby, create, update, remove };
};