
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { API_BASE_URL } from "../services/adminApi";

function getVisitorId() {
  let visitorId = localStorage.getItem("portfolio_visitor_id");

  if (!visitorId) {
    visitorId = window.crypto?.randomUUID
      ? window.crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2)}`;

    localStorage.setItem("portfolio_visitor_id", visitorId);
  }

  return visitorId;
}

function getDeviceType() {
  const userAgent = navigator.userAgent;

  if (/tablet|ipad/i.test(userAgent)) return "Tablet";
  if (/mobile|android|iphone/i.test(userAgent)) return "Mobile";

  return "Desktop";
}

function getBrowser() {
  const userAgent = navigator.userAgent;

  if (userAgent.includes("Edg/")) return "Microsoft Edge";
  if (userAgent.includes("OPR/")) return "Opera";
  if (userAgent.includes("Chrome/")) return "Chrome";
  if (userAgent.includes("Firefox/")) return "Firefox";
  if (userAgent.includes("Safari/")) return "Safari";

  return "Unknown";
}

function VisitorTracker() {
  const location = useLocation();

  useEffect(() => {
    if (
      location.pathname.includes("/my-dashboard") ||
      location.pathname.includes("/manage")
    ) {
      return;
    }

    let timeoutId;
    let idleCallbackId;

    const trackVisit = () => {
      const payload = {
        visitor_id: getVisitorId(),
        page: location.pathname,
        device_type: getDeviceType(),
        browser: getBrowser(),
        referrer: document.referrer || "",
      };

      fetch(`${API_BASE_URL}/api/analytics/track/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
        keepalive: true,
      }).catch((error) => {
        console.error("Visitor tracking failed:", error);
      });
    };

    // Send analytics when the browser is idle.
    if ("requestIdleCallback" in window) {
      idleCallbackId = window.requestIdleCallback(trackVisit, {
        timeout: 2500,
      });
    } else {
      timeoutId = setTimeout(trackVisit, 1200);
    }

    return () => {
      if (timeoutId) {
        clearTimeout(timeoutId);
      }

      if (
        idleCallbackId !== undefined &&
        "cancelIdleCallback" in window
      ) {
        window.cancelIdleCallback(idleCallbackId);
      }
    };
  }, [location.pathname]);

  return null;
}

export default VisitorTracker;
