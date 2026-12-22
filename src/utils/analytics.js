const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxIl-e-ekmGGUxL482SuJ57Dg8MIrkkRv0AqGpZEWKexMJM0Yj76b4JvILvm4vABDY_sA/exec";

/**
 * Tracks an interaction event and records it in the Google Sheet.
 * Mode is 'no-cors' to avoid preflight issues (fire-and-forget).
 * @param {string} event - The type of event (e.g., 'visit', 'click_link', 'video_play')
 * @param {string} target - The subject of the event (e.g., 'Skull Troop', 'Intro video')
 * @param {string} details - Additional meta information (e.g., browser or device info)
 */
export const trackEvent = async (event, target = "", details = "") => {
  try {
    await fetch(SCRIPT_URL, {
      method: "POST",
      mode: "no-cors",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ event, target, details }),
    });
  } catch (error) {
    console.error("Error tracking event:", error);
  }
};
