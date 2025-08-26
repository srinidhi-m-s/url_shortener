import axios from "axios";

export const Log = async (service, severity, type, message) => {
  try {
   
    await axios.post("http://localhost:5000/logs", {
      service,
      severity,
      type,
      message,
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    console.error("Logging failed:", err.message);
  }
};
