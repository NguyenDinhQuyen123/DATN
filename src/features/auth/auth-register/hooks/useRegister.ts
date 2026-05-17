"use client";

import { useCallback, useContext, useState } from "react";

import { AuthContext } from "@/src/features/auth/auth-account/context/AuthContext";
import { authRegisterService } from "../services/register.service";

import type { RegisterRequest } from "../types/register.type";

export const useRegister = () => {
  const auth = useContext(AuthContext);
  if (!auth) throw new Error("AuthContext not found");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const register = useCallback(async (dataReq: RegisterRequest) => {
    setLoading(true);
    setError(null);

    try {
      const res = await authRegisterService.register(dataReq);

      return res.data;
    } 
    catch (err) {
      setError(err instanceof Error ? err.message : "Đăng ký thất bại");
      throw err;
    } 
    finally {
      setLoading(false);
    }
  }, []);

  return { register, loading, error };
};