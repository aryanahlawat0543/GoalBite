import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { getDoc, doc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import {
  subscribeToAdminConfig,
  DEFAULT_ADMIN_CONFIG,
  type AdminConfig,
} from "@/lib/adminService";
import { useAuth } from "./AuthContext";

interface AdminContextType {
  config: AdminConfig;
  isAdmin: boolean;
  configLoading: boolean;
}

const AdminContext = createContext<AdminContextType>({
  config: DEFAULT_ADMIN_CONFIG,
  isAdmin: false,
  configLoading: true,
});

export function AdminProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [config, setConfig] = useState<AdminConfig>(DEFAULT_ADMIN_CONFIG);
  const [isAdmin, setIsAdmin] = useState(false);
  const [configLoading, setConfigLoading] = useState(true);

  useEffect(() => {
    const unsub = subscribeToAdminConfig((cfg) => {
      setConfig(cfg);
      setConfigLoading(false);
    });
    return unsub;
  }, []);

  useEffect(() => {
    if (!user) { setIsAdmin(false); return; }
    getDoc(doc(db, "users", user.uid)).then((snap) => {
      setIsAdmin(snap.exists() ? snap.data()?.isAdmin === true : false);
    }).catch(() => setIsAdmin(false));
  }, [user?.uid]);

  return (
    <AdminContext.Provider value={{ config, isAdmin, configLoading }}>
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  return useContext(AdminContext);
}
