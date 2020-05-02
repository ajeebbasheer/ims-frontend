export function getDMYT(date) {
  return {
    day: date.getDate(),
    month: date.getMonth() + 1,
    year: date.getFullYear(),
    time: date.getTime(),
  };
}

export function getDDMonthYYYY(date) {
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function getDDMMYYYY(date) {
  return date.toLocaleDateString(undefined, {
    day: "numeric",
    month: "numeric",
    year: "numeric",
  });
}

export function getDateFromStr(date_string) {
  return new Date(date_string);
}

export function setDateToStr(date_obj) {
  return;
}
