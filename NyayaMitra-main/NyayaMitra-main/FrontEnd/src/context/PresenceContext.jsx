import React, { createContext, useContext, useState, useCallback, useMemo } from "react";

const PresenceStateContext = createContext();
const PresenceActionsContext = createContext();

export const usePresenceState = () => {
  const context = useContext(PresenceStateContext);
  if (!context) {
    throw new Error("usePresenceState must be used within PresenceProvider");
  }
  return context;
};

export const usePresenceActions = () => {
  const context = useContext(PresenceActionsContext);
  if (!context) {
    throw new Error("usePresenceActions must be used within PresenceProvider");
  }
  return context;
};

export const usePresence = () => {
  const state = usePresenceState();
  const actions = usePresenceActions();
  return useMemo(() => ({ ...state, ...actions }), [state, actions]);
};

export const PresenceProvider = ({ children }) => {
  const [presence, setPresence] = useState({});

  const updatePresence = useCallback((userId, data) => {
    if (!userId) return;
    
    setPresence((prev) => {
      const existing = prev[userId];
      
      // Throttle updates: If last update was less than 30 seconds ago AND status/name haven't changed, skip
      const now = new Date().getTime();
      if (existing && 
          existing.status === data.status && 
          existing.name === data.name && 
          (now - (existing.lastUpdated || 0) < 30000)) {
        return prev;
      }
      
      return {
        ...prev,
        [userId]: {
          ...prev[userId],
          ...data,
          lastUpdated: now,
        },
      };
    });
  }, []);

  const setOnline = useCallback((userId, userData = {}) => {
    updatePresence(userId, {
      status: "online",
      lastSeen: new Date().getTime(),
      ...userData,
    });
  }, [updatePresence]);

  const setOffline = useCallback((userId) => {
    if (!userId) return;
    setPresence((prev) => ({
      ...prev,
      [userId]: {
        ...prev[userId],
        status: "offline",
        lastSeen: new Date().getTime(),
        lastUpdated: new Date().getTime(),
      },
    }));
  }, []);

  const stateValue = useMemo(() => {
    const getPresence = (userId) => presence[userId] || { status: "offline", lastSeen: null };
    const isOnline = (userId) => presence[userId]?.status === "online";
    
    const getLastSeen = (userId) => {
      const userPresence = presence[userId];
      if (!userPresence || !userPresence.lastSeen) return null;
      const diff = new Date().getTime() - userPresence.lastSeen;
      if (diff < 60000) return "now";
      if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
      if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;
      return `${Math.floor(diff / 86400000)}d ago`;
    };

    return { presence, getPresence, isOnline, getLastSeen };
  }, [presence]);

  const actionsValue = useMemo(() => ({
    updatePresence,
    setOnline,
    setOffline,
  }), [updatePresence, setOnline, setOffline]);

  return (
    <PresenceStateContext.Provider value={stateValue}>
      <PresenceActionsContext.Provider value={actionsValue}>
        {children}
      </PresenceActionsContext.Provider>
    </PresenceStateContext.Provider>
  );
};
