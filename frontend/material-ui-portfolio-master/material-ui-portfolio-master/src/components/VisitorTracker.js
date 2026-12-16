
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

    const trackVisit = async () => {
      const payload = {
        visitor_id: getVisitorId(),
        page: location.pathname,
        device_type: getDeviceType(),
        browser: getBrowser(),
        referrer: document.referrer || "",
      };

      console.log("Visitor tracking payload:", payload);

      try {
        const response = await fetch(
          `${API_BASE_URL}/api/analytics/track/`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(payload),
          }
        );

        const responseData = await response.json();

        console.log("Tracking HTTP status:", response.status);
        console.log("Tracking server response:", responseData);

        if (!response.ok) {
          console.error("Visitor tracking rejected:", responseData);
        }
      } catch (error) {
        console.error("Visitor tracking failed:", error);
      }
    };

    trackVisit();
  }, [location.pathname]);

  return null;
}

export default VisitorTracker;
