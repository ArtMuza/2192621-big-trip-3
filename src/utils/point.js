import dayjs from 'dayjs';
import isSameOrBefore from 'dayjs/plugin/isSameOrBefore';
import isSameOrAfter from 'dayjs/plugin/isSameOrAfter';

dayjs.extend(isSameOrBefore);
dayjs.extend(isSameOrAfter);

const DateFormat = {
  DATE: 'MMM D',
  FORM_DATE: 'DD/MM/YY HH:mm',
  TIME: 'HH:mm',
  MACHINE_DATE: 'YYYY-MM-DD',
  MACHINE_DATE_TIME: 'YYYY-MM-DDTHH:mm'
};

const PAD_LENGTH = 2;
const PAD_CHAR = '0';
const MINUTES_IN_HOUR = 60;
const HOURS_IN_DAY = 24;
const MINUTES_IN_DAY = MINUTES_IN_HOUR * HOURS_IN_DAY;

const humanizePointDate = (date) => date ? dayjs(date).format(DateFormat.DATE).toUpperCase() : '';

const humanizePointFormDate = (date) => date ? dayjs(date).format(DateFormat.FORM_DATE) : '';

const humanizePointTime = (date) => date ? dayjs(date).format(DateFormat.TIME) : '';

const formatMachineDate = (date) => date ? dayjs(date).format(DateFormat.MACHINE_DATE) : '';

const formatMachineDateTime = (date) => date ? dayjs(date).format(DateFormat.MACHINE_DATE_TIME) : '';

const isPointFuture = (dateFrom) => dayjs(dateFrom).isAfter(dayjs());

const isPointPast = (dateTo) => dayjs(dateTo).isBefore(dayjs());

const isPointPresent = (dateFrom, dateTo) =>
  dayjs(dateFrom).isSameOrBefore(dayjs()) && dayjs(dateTo).isSameOrAfter(dayjs());

const sortPointByDay = (pointA, pointB) =>
  dayjs(pointA.dateFrom).diff(dayjs(pointB.dateFrom));

const sortPointByTime = (pointA, pointB) => {
  const durationA = dayjs(pointA.dateTo).diff(dayjs(pointA.dateFrom));
  const durationB = dayjs(pointB.dateTo).diff(dayjs(pointB.dateFrom));
  return durationB - durationA;
};

const sortPointByPrice = (pointA, pointB) => pointB.basePrice - pointA.basePrice;

const padNumber = (number) => String(number).padStart(PAD_LENGTH, PAD_CHAR);

const humanizePointDuration = (dateFrom, dateTo) => {
  const durationInMinutes = dayjs(dateTo).diff(dayjs(dateFrom), 'minute');
  const days = Math.floor(durationInMinutes / MINUTES_IN_DAY);
  const hours = Math.floor((durationInMinutes % MINUTES_IN_DAY) / MINUTES_IN_HOUR);
  const minutes = durationInMinutes % MINUTES_IN_HOUR;

  if (days > 0) {
    return `${padNumber(days)}D ${padNumber(hours)}H ${padNumber(minutes)}M`;
  }

  if (hours > 0) {
    return `${padNumber(hours)}H ${padNumber(minutes)}M`;
  }

  return `${padNumber(minutes)}M`;
};

export {
  humanizePointDate,
  humanizePointFormDate,
  humanizePointTime,
  formatMachineDate,
  formatMachineDateTime,
  isPointFuture,
  isPointPast,
  isPointPresent,
  sortPointByDay,
  sortPointByTime,
  sortPointByPrice,
  humanizePointDuration
};
