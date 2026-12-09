import dayjs from 'dayjs';

const DateFormat = {
  DATE: 'MMM D',
  FORM_DATE: 'DD/MM/YY HH:mm',
  TIME: 'HH:mm',
  MACHINE_DATE: 'YYYY-MM-DD',
  MACHINE_DATE_TIME: 'YYYY-MM-DDTHH:mm'
};

const humanizePointDate = (date) => date ? dayjs(date).format(DateFormat.DATE).toUpperCase() : '';

const humanizePointFormDate = (date) => date ? dayjs(date).format(DateFormat.FORM_DATE) : '';

const humanizePointTime = (date) => date ? dayjs(date).format(DateFormat.TIME) : '';

const formatMachineDate = (date) => date ? dayjs(date).format(DateFormat.MACHINE_DATE) : '';

const formatMachineDateTime = (date) => date ? dayjs(date).format(DateFormat.MACHINE_DATE_TIME) : '';

export {
  humanizePointDate,
  humanizePointFormDate,
  humanizePointTime,
  formatMachineDate,
  formatMachineDateTime
};
