// Returns the IST time as "HH:mm" and the IST date as "YYYY-MM-DD"
function getIstNow(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(date);

  const get = (type) => parts.find((p) => p.type === type).value;
  const hour = get("hour") === "24" ? "00" : get("hour");

  return {
    time: `${hour}:${get("minute")}`,
    date: `${get("year")}-${get("month")}-${get("day")}`,
  };
}

module.exports = { getIstNow };
