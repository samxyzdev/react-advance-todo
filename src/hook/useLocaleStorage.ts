import { useEffect, useState } from "react";

// 1. initialValue ek function kyun ho sakta hai? (Lazy Initialization)
// React ke useState mein hum initial value do tariko se de sakte hain:

// Normal Value: useState([]) ya useState(0)

// Function (Lazy Initialization): useState(() => { return [] })

// Hum function wala tarika tab use karte hain jab initial value nikalna thoda "heavy" ya slow process ho (jaise localStorage se data read karna). Function dene se React us code ko sirf pehle render par chalata hai, har baar re-render hone par nahi.

export function useLocalStorage<T>(key: string, initialValue: T | (() => T)) {
  const [todos, setTodos] = useState<T>(() => {
    const localValue = localStorage.getItem(key);
    if (localValue === null) {
      if (typeof initialValue === "function") {
        return (initialValue as () => T)();
      } else {
        return initialValue;
      }
    } else {
      return JSON.parse(localValue);
    }
  });

  useEffect(() => {
    if (todos === null) {
      localStorage.removeItem(key);
    } else {
      localStorage.setItem(key, JSON.stringify(todos));
    }
  }, [key, todos]);

  return [todos, setTodos] as const;
}
