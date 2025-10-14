import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const GameContext = createContext();

export const GameProvider = ({ children }) => {
  const [settings, setSettings] = useState({
    rate: '', 
    multiplier: '',
    overtime: '',
    type: '',
  });
  const [shifts, setShifts] = useState([])

  useEffect(() => {
    const loadData = async () => {
      try {
        const savedSettings = await AsyncStorage.getItem('settings');
        if (savedSettings !== null) setSettings(JSON.parse(savedSettings) || {});
        const savedShifts = await AsyncStorage.getItem('shifts');
        if (savedShifts !== null) setShifts(JSON.parse(savedShifts) || []);
      } catch (e) {
        console.log('Error loading coins from AsyncStorage:', e);
      }
    };
    loadData();
  }, []);

  useEffect(() => {
    const saveData = async () => {
      try {
        await AsyncStorage.setItem('settings', JSON.stringify(settings));
        await AsyncStorage.setItem('shifts', JSON.stringify(shifts));
      } catch (e) {
        console.log('Error saving coins to AsyncStorage:', e);
      }
    };
    saveData();
  }, [settings, shifts]);

  const addSettings = (setting) => {
    setSettings({
      ...settings,
      rate: setting.rate, 
      multiplier: setting.multiplier,
      overtime: setting.overtime,
      type: setting.type,
    });
  };

  const updateSettings = (setting) => {
    setSettings({
      ...settings,
      rate: setting.rate, 
      multiplier: setting.multiplier,
      overtime: setting.overtime,
      type: setting.type,
    });
  };

  const addShifts = (shift) => {
    setShifts([
      ...shifts, 
      { 
      id: Date.now(),
      change: shift.rete,
      date: shift.date,
      start: shift.start,
      end: shift.end,
      break: shift.break,
      notes: shift.notes,
      hours: shift.hours
    }]);
  };

  const deleteShifts = (id) => {
    const updateShifts = shifts.filter((item) => item.id !== id);
    setShifts(updateShifts)
  }
  
  return (
    <GameContext.Provider value={{ addShifts, deleteShifts, shifts, addSettings, updateSettings, settings }}>
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => useContext(GameContext);