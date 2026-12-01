import dayjs from 'dayjs';

const DateFormat = {
  DATE: 'MMM D',
  FORM_DATE: 'DD/MM/YY HH:mm',
  TIME: 'HH:mm',
  MACHINE_DATE: 'YYYY-MM-DD',
  MACHINE_DATE_TIME: 'YYYY-MM-DDTHH:mm'
};

const getRandomArrayElement = (items) => items[Math.floor(Math.random() * items.length)];

const getRandomInteger = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

const humanizePointDate = (date) => date ? dayjs(date).format(DateFormat.DATE).toUpperCase() : '';

const humanizePointFormDate = (date) => date ? dayjs(date).format(DateFormat.FORM_DATE) : '';

const humanizePointTime = (date) => date ? dayjs(date).format(DateFormat.TIME) : '';

const formatMachineDate = (date) => date ? dayjs(date).format(DateFormat.MACHINE_DATE) : '';

const formatMachineDateTime = (date) => date ? dayjs(date).format(DateFormat.MACHINE_DATE_TIME) : '';

const capitalize = (word) => `${word[0].toUpperCase()}${word.slice(1)}`;

export {
  getRandomArrayElement,
  getRandomInteger,
  humanizePointDate,
  humanizePointFormDate,
  humanizePointTime,
  formatMachineDate,
  formatMachineDateTime,
  capitalize
};
