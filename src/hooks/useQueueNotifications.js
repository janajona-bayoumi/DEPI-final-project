import { useState, useEffect, useRef, useCallback } from "react";
import { getQueue, subscribe } from "../services";

export default function useQueueNotifications({
  doctorId,
  date,
  ticketNumber,
}) {
  const [permission, setPermission] = useState(
    "Notification" in window ? Notification.permission : "unsupported",
  );
  const [toast, setToast] = useState(null);
  const [waiting, setWaiting] = useState(null);
  const [currentNumber, setCurrentNumber] = useState(0);
  const sent = useRef({ two: false, next: false });

  useEffect(() => {
    sent.current = { two: false, next: false };
    setWaiting(null);
    setCurrentNumber(0); // جديد
  }, [doctorId, date, ticketNumber]);

  const enable = async () => {
    if (!("Notification" in window)) return;
    const result = await Notification.requestPermission();
    setPermission(result);
  };

  const notify = useCallback(
    (message) => {
      setToast(message);
      if (permission === "granted") {
        new Notification("MediQueue", { body: message });
      }
    },
    [permission],
  );

  const refresh = useCallback(async () => {
    if (!doctorId || !date || !ticketNumber) return;
    const queue = await getQueue(doctorId, date, ticketNumber);
    setWaiting(queue.waiting);
    setCurrentNumber(queue.currentNumber); // جديد
  }, [doctorId, date, ticketNumber]);

  useEffect(() => {
    refresh();
    const timer = setInterval(refresh, 3000);
    const unsubscribe = subscribe(refresh);
    return () => {
      clearInterval(timer);
      unsubscribe();
    };
  }, [refresh]);

  useEffect(() => {
    if (waiting === 2 && !sent.current.two) {
      sent.current.two = true;
      notify("2 patients ahead of you");
    }
    if (waiting === 0 && currentNumber > 0 && !sent.current.next) {
      sent.current.next = true;
      notify("It's your turn next, please get ready");
    }
  }, [waiting, currentNumber, notify]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 5000);
    return () => clearTimeout(timer);
  }, [toast]);

  return {
    permission,
    enable,
    toast,
    clearToast: () => setToast(null),
    waiting,
    currentNumber,
  };
}
