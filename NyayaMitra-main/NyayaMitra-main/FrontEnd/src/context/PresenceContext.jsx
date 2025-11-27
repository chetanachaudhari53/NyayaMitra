import React, { createContext, useContext, useState, useCallback } from "react";

const PresenceContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const usePresence = () => {
  const context = useContext(PresenceContext);
  if (!context) {
    throw new Error("usePresence must be used within PresenceProvider");
  }
  return context;
};

export const PresenceProvider = ({ children }) => {
  const [presence, setPresence] = useState({});

  const updatePresence = useCallback((userId, data) => {
    setPresence((prev) => ({
      ...prev,
      [userId]: {
        ...prev[userId],
        ...data,
        lastUpdated: new Date().getTime(),
      },
    }));
  }, []);

  const setOnline = useCallback((userId, userData = {}) => {
    updatePresence(userId, {
      status: "online",
      lastSeen: new Date().getTime(),
      ...userData,
    });
  }, [updatePresence]);

  const setOffline = useCallback((userId) => {
    setPresence((prev) => ({
      ...prev,
      [userId]: {
        ...prev[userId],
        status: "offline",
        lastSeen: new Date().getTime(),
      },
    }));
  }, []);

  const getPresence = useCallback((userId) => {
    return presence[userId] || {
      status: "offline",
      lastSeen: null,
    };
  }, [presence]);

  const getLastSeen = useCallback((userId) => {
    const userPresence = presence[userId];
    if (!userPresence) return null;

    const lastSeen = userPresence.lastSeen;
    if (!lastSeen) return null;

    const now = new Date().getTime();
    const diff = now - lastSeen;

    if (diff < 60000) {
      return "now";
    } else if (diff < 3600000) {
      const minutes = Math.floor(diff / 60000);
      return `${minutes}m ago`;
    } else if (diff < 86400000) {
      const hours = Math.floor(diff / 3600000);
      return `${hours}h ago`;
    } else {
      const days = Math.floor(diff / 86400000);
      return `${days}d ago`;
    }
  }, [presence]);

  const isOnline = useCallback((userId) => {
    const userPresence = presence[userId];
    return userPresence?.status === "online";
  }, [presence]);

  const value = {
    presence,
    updatePresence,
    setOnline,
    setOffline,
    getPresence,
    getLastSeen,
    isOnline,
  };

  return (
    <PresenceContext.Provider value={value}>{children}</PresenceContext.Provider>
  );
};
