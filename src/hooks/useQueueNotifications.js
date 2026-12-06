import { useState, useEffect, useRef, useCallback } from "react";
import { getQueue, subscribe } from "../services";

export default function useQueueNotifications({
  appointmentId,
  doctorId,
  date,
  ticketNumber,
  status = "booked",
  doctorName = "",
}) {
  const [permission, setPermission] = useState(
    "Notification" in window ? Notification.permission : "unsupported",
  );

  const [toast, setToast] = useState(null);

  const [info, setInfo] = useState({
    key: null,
    waiting: null,
    currentNumber: 0,
  });

  const sent = useRef({ key: null, two: false, next: false, now: false });

  // رقم الموعد (id) جزء من المفتاح: بعد resetDemoData الموعد الجديد ياخد id جديد
  const key =
    appointmentId && doctorId && date && ticketNumber
      ? `${appointmentId}|${doctorId}|${date}|${ticketNumber}`
      : null;

  const ready = key !== null && info.key === key;
  const waiting = ready ? info.waiting : null;
  const currentNumber = ready ? info.currentNumber : 0;

  const enable = async () => {
    if (!("Notification" in window)) return;

    const result = await Notification.requestPermission();
    setPermission(result);
  };

  const notify = useCallback(
    (title, message, type) => {
      setToast({ title, message, type });

      if (permission === "granted") {
        new Notification(title, { body: message });
      }
    },
    [permission],
  );

  const refresh = useCallback(async () => {
    if (!key) return;

    const queue = await getQueue(doctorId, date, ticketNumber);

    setInfo((prev) =>
      prev.key === key &&
      prev.waiting === queue.waiting &&
      prev.currentNumber === queue.currentNumber
        ? prev
        : {
            key,
            waiting: queue.waiting,
            currentNumber: queue.currentNumber,
          },
    );
  }, [key, doctorId, date, ticketNumber]);

  useEffect(() => {
    const initialRefresh = setTimeout(() => {
      refresh();
    }, 0);

    const timer = setInterval(refresh, 3000);
    const unsubscribe = subscribe(refresh);

    return () => {
      clearTimeout(initialRefresh);
      clearInterval(timer);
      unsubscribe();
    };
  }, [refresh]);

  useEffect(() => {
    if (!ready) return;

    const storageKey = `mediqueue-notifications-${key}`;

    // تذكرة جديدة: نقرا اللي اتبعت لها قبل كده (لو فيه)
    if (sent.current.key !== key) {
      let saved = null;
      try {
        saved = JSON.parse(sessionStorage.getItem(storageKey));
      } catch {
        saved = null;
      }
      sent.current = saved
        ? { two: false, next: false, now: false, ...saved, key }
        : { key, two: false, next: false, now: false };
    }

    // نحفظ اللي اتبعت، عشان ما يتكررش حتى بعد الـ refresh
    const persist = () => {
      sessionStorage.setItem(
        storageKey,
        JSON.stringify({
          two: sent.current.two,
          next: sent.current.next,
          now: sent.current.now,
        }),
      );
    };

    const doctor = doctorName ? doctorName : "Your doctor";
    const ticket = `Ticket #${ticketNumber}`;

    const isNow =
      status === "in-progress" ||
      (status === "booked" &&
        currentNumber > 0 &&
        currentNumber === Number(ticketNumber));

    if (isNow) {
      if (!sent.current.now) {
        sent.current.now = true;
        persist();
        notify(
          "It's your turn!",
          `${doctor} · ${ticket}. Please proceed to the doctor's room.`,
          "turn",
        );
      }
      return;
    }

    if (status !== "booked") return;

    if (waiting === 2 && !sent.current.two) {
      sent.current.two = true;
      persist();
      notify(
        "Your turn is approaching",
        `${doctor} · ${ticket}. 2 patients ahead of you.`,
        "approaching",
      );
    }

    if (waiting === 0 && currentNumber > 0 && !sent.current.next) {
      sent.current.next = true;
      persist();
      notify(
        "You're next!",
        `${doctor} · ${ticket}. Please get ready.`,
        "next",
      );
    }
  }, [
    ready,
    key,
    status,
    waiting,
    currentNumber,
    doctorName,
    ticketNumber,
    notify,
  ]);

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
