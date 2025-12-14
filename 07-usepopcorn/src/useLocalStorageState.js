import { useState, useEffect } from "react";

export function useLocalStorageState(initialState, key) {
  const [value, setValue] = useState(() => {
    const getLocalData = localStorage.getItem("key");
    return getLocalData ? JSON.parse(getLocalData) : initialState;
  });

  useEffect(() => {
    localStorage.setItem("key", JSON.stringify(value));
  }, [value, key]);

  return [value, setValue];
}
