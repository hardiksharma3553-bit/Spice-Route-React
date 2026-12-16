
/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useRef, useState } from 'react';
import { initialTables, statusCycle } from '../data/menuData';

const RestaurantContext = createContext();

export function RestaurantProvider({ children }) {
  const [tables, setTables] = useState(initialTables);
  const [showPopup, setShowPopup] = useState(false);
  const [orders, setOrdersState] = useState(() => {
    try { return JSON.parse(window.localStorage.getItem('spice-route-orders') || '[]'); }
    catch { return []; }
  });
  const [toast, setToast] = useState('');
  const toastTimer = useRef(null);

  function notify(message) {
    setToast(message);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(''), 2600);
  }

  function setOrders(update) {
    setOrdersState(current => {
      const next = typeof update === 'function' ? update(current) : update;
      window.localStorage.setItem('spice-route-orders', JSON.stringify(next));
      return next;
    });
  }

  const changeTableStatus = (id) => {
    setTables((previousTables) =>
      previousTables.map((table) => {
        if (table.id !== id) return table;

        const index = statusCycle.indexOf(table.status);

        return {
          ...table,
          status: statusCycle[(index + 1) % statusCycle.length],
        };
      })
    );
  };

  function setTableStatus(id, status) {
    setTables(previous => previous.map(table => table.id === id ? { ...table, status } : table));
  }

  return (
    <RestaurantContext.Provider
      value={{
        tables,
        setTables,
        changeTableStatus,
        cycleTableStatus: changeTableStatus,
        setTableStatus,
        orders,
        setOrders,
        toast,
        notify,
        showPopup,
        setShowPopup,
      }}
    >
      {children}
    </RestaurantContext.Provider>
  );
}

export function useRestaurant() {
  return useContext(RestaurantContext);
}
