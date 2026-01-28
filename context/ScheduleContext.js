import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, useEffect, useState } from "react";

export const ScheduleContext = createContext();

export function ScheduleProvider({ children }) {
  const [schedules, setSchedules] = useState([]);

  // 🔄 CARREGA DO STORAGE
  useEffect(() => {
    loadSchedules();
  }, []);

  const loadSchedules = async () => {
    const data = await AsyncStorage.getItem("SCHEDULES");
    if (data) setSchedules(JSON.parse(data));
  };

  const saveSchedules = async (newSchedules) => {
    setSchedules(newSchedules);
    await AsyncStorage.setItem("SCHEDULES", JSON.stringify(newSchedules));
  };

  // ➕ CRIAR
  const addSchedule = (time) => {
    const newSchedule = {
      id: Date.now().toString(),
      time,
    };
    saveSchedules([...schedules, newSchedule]);
  };

  // ✏️ EDITAR
  const editSchedule = (id, newTime) => {
    const updated = schedules.map(item =>
      item.id === id ? { ...item, time: newTime } : item
    );
    saveSchedules(updated);
  };

  // ❌ REMOVER
  const removeSchedule = (id) => {
    const filtered = schedules.filter(item => item.id !== id);
    saveSchedules(filtered);
  };

  return (
    <ScheduleContext.Provider
      value={{
        schedules,
        addSchedule,
        editSchedule,
        removeSchedule,
      }}
    >
      {children}
    </ScheduleContext.Provider>
  );
}
