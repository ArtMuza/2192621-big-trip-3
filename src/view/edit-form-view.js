import AbstractStatefulView from '../framework/view/abstract-stateful-view.js';
import { humanizePointFormDate } from '../utils/point.js';
import { capitalize } from '../utils/common.js';
import { POINT_TYPES } from '../const.js';

import flatpickr from 'flatpickr';
import 'flatpickr/dist/flatpickr.min.css';

const DATEPICKER_DATE_FORMAT = 'd/m/y H:i';

const BLANK_POINT = {
  type: 'taxi',
  destinationId: null,
  dateFrom: null,
  dateTo: null,
  basePrice: 0,
  offerIds: [],
  isFavorite: false
};

function createOffersTemplate(point, offers) {
  return offers.map((offer) => {
    const isChecked = point.offerIds.includes(offer.id) ? 'checked' : '';
    return `
    <div class="event__offer-selector">
      <input class="event__offer-checkbox  visually-hidden" id="event-offer-${offer.id}" type="checkbox" name="event-offer-${offer.id}" ${isChecked}>
      <label class="event__offer-label" for="event-offer-${offer.id}">
      <span class="event__offer-title">${offer.title}</span>
      &plus;&euro;&nbsp;
      <span class="event__offer-price">${offer.price}</span>
      </label>
      </div>
    `;
  }).join('');
}

function createPhotosTemplate(destination) {
  if (!destination) {
    return '';
  }
  return destination.pictures.map((picture) => `
  <img class="event__photo" src="${picture.src}" alt="${picture.description}">`).join('');
}

function createTypesTemplate(currentType) {
  return POINT_TYPES.map((typeItem) => `
  <div class="event__type-item">
    <input id="event-type-${typeItem}-1" class="event__type-input  visually-hidden" type="radio" name="event-type" value="${typeItem}" ${currentType === typeItem ? 'checked' : ''}>
    <label class="event__type-label  event__type-label--${typeItem}" for="event-type-${typeItem}-1">${capitalize(typeItem)}</label>
  </div>
  `).join('');
}

function createEditFormTemplate(state) {
  const { type, dateFrom, dateTo, basePrice, destination, allOffersByType, destinations } = state;
  const startDate = humanizePointFormDate(dateFrom);
  const endDate = humanizePointFormDate(dateTo);
  const offersTemplate = createOffersTemplate(state, allOffersByType[type] || []);
  const photosTemplate = createPhotosTemplate(destination);

  return `<li class="trip-events__item">
  <form class="event event--edit" action="#" method="post">
                <header class="event__header">
                  <div class="event__type-wrapper">
                    <label class="event__type  event__type-btn" for="event-type-toggle-1">
                      <span class="visually-hidden">Choose event type</span>
                      <img class="event__type-icon" width="17" height="17" src="img/icons/${type}.png" alt="Event type icon">
                    </label>
                    <input class="event__type-toggle  visually-hidden" id="event-type-toggle-1" type="checkbox">

                    <div class="event__type-list">
                      <fieldset class="event__type-group">
                        <legend class="visually-hidden">Event type</legend>
                        ${createTypesTemplate(type)}
                      </fieldset>
                    </div>
                  </div>

                  <div class="event__field-group  event__field-group--destination">
                    <label class="event__label  event__type-output" for="event-destination-1">
                      ${type}
                    </label>
                    <input class="event__input  event__input--destination" id="event-destination-1" type="text" name="event-destination" value="${destination ? destination.name : ''}" list="destination-list-1">
                    <datalist id="destination-list-1">
                    ${destinations.map((city) => `<option value="${city.name}"></option>`).join('')}
                    </datalist>
                  </div>

                  <div class="event__field-group  event__field-group--time">
                    <label class="visually-hidden" for="event-start-time-1">From</label>
                    <input class="event__input  event__input--time" id="event-start-time-1" type="text" name="event-start-time" value="${startDate}">
                    &mdash;
                    <label class="visually-hidden" for="event-end-time-1">To</label>
                    <input class="event__input  event__input--time" id="event-end-time-1" type="text" name="event-end-time" value="${endDate}">
                  </div>

                  <div class="event__field-group  event__field-group--price">
                    <label class="event__label" for="event-price-1">
                      <span class="visually-hidden">Price</span>
                      &euro;
                    </label>
                    <input class="event__input  event__input--price" id="event-price-1" type="text" name="event-price" value="${basePrice || ''}">
                  </div>

                  <button class="event__save-btn  btn  btn--blue" type="submit">Save</button>
                  <button class="event__reset-btn" type="reset">Delete</button>
                  <button class="event__rollup-btn" type="button">
                    <span class="visually-hidden">Open event</span>
                  </button>
                </header>
                <section class="event__details">
                  <section class="event__section  event__section--offers">
                    <h3 class="event__section-title  event__section-title--offers">Offers</h3>

                    <div class="event__available-offers">
                      ${offersTemplate}
                    </div>
                  </section>

                  <section class="event__section  event__section--destination">
                    <h3 class="event__section-title  event__section-title--destination">Destination</h3>
                    <p class="event__destination-description">${destination ? destination.description : ''}</p>

                    <div class="event__photos-container">
                      <div class="event__photos-tape">${photosTemplate}</div>
                    </div>
                  </section>
                </section>
              </form>
              </li>`;
}

export default class EditFormView extends AbstractStatefulView {
  #handleFormSubmit = null;
  #handleRollupClick = null;

  #startDatepicker = null;
  #endDatepicker = null;

  constructor({ point = BLANK_POINT, destination = null, allOffersByType = {}, destinations = [], onFormSubmit, onRollupClick }) {
    super();
    this._setState(EditFormView.parsePointToState(point, destination, allOffersByType, destinations));
    this.#handleFormSubmit = onFormSubmit;
    this.#handleRollupClick = onRollupClick;

    this._restoreHandlers();
  }

  _restoreHandlers() {
    this.element.querySelector('.event--edit')
      .addEventListener('submit', this.#formSubmitHandler);

    this.element.querySelector('.event__rollup-btn')
      .addEventListener('click', this.#rollupClickHandler);

    this.element.querySelector('.event__type-group')
      .addEventListener('change', this.#typeChangeHandler);

    this.element.querySelector('.event__input--destination')
      .addEventListener('change', this.#destinationChangeHandler);

    this.element.querySelector('.event__input--price')
      .addEventListener('input', this.#priceChangeHandler);

    this.element.querySelector('.event__available-offers')
      .addEventListener('change', this.#offersChangeHandler);

    this.#setDatepickers();
  }

  get template() {
    return createEditFormTemplate(this._state);
  }

  reset(point, destination, allOffersByType, destinations) {
    this.updateElement(
      EditFormView.parsePointToState(point, destination, allOffersByType, destinations),
    );
  }

  removeElement() {
    super.removeElement();

    this.#startDatepicker?.destroy();
    this.#endDatepicker?.destroy();
    this.#startDatepicker = null;
    this.#endDatepicker = null;
  }

  #formSubmitHandler = (evt) => {
    evt.preventDefault();
    this.#handleFormSubmit();
  };

  #rollupClickHandler = (evt) => {
    evt.preventDefault();
    this.#handleRollupClick();
  };

  #typeChangeHandler = (evt) => {
    evt.preventDefault();
    this.updateElement({
      type: evt.target.value,
      offerIds: [],
    });
  };

  #destinationChangeHandler = (evt) => {
    evt.preventDefault();
    const destination = this._state.destinations.find((city) => city.name === evt.target.value);

    if (destination) {
      this.updateElement({
        destination,
        destinationId: destination.id,
      });
    } else {
      evt.target.value = this._state.destination?.name ?? '';
    }
  };

  #priceChangeHandler = (evt) => {
    this._setState({ basePrice: evt.target.value });
  };

  #offersChangeHandler = (evt) => {
    evt.preventDefault();
    const offerId = Number(evt.target.id.replace('event-offer-', ''));
    const offerIds = this._state.offerIds.includes(offerId)
      ? this._state.offerIds.filter((id) => id !== offerId)
      : [...this._state.offerIds, offerId];
    this._setState({ offerIds });
  };

  #dateFromChangeHandler = ([date]) => {
    this._setState({ dateFrom: date });
    this.#endDatepicker.set('minDate', date);
  };

  #dateToChangeHandler = ([date]) => {
    this._setState({ dateTo: date });
    this.#startDatepicker.set('maxDate', date);
  };

  #createDatepicker(inputElement, defaultDate, onChange, extraOptions = {}) {
    return flatpickr(inputElement, {
      dateFormat: DATEPICKER_DATE_FORMAT,
      enableTime: true,
      'time_24hr': true,
      closeOnSelect: false,
      defaultDate,
      onChange,
      ...extraOptions
    });
  }

  #setDatepickers() {
    const [startDateInput, endDateInput] = this.element.querySelectorAll('.event__input--time');
    this.#startDatepicker = this.#createDatepicker(
      startDateInput,
      this._state.dateFrom,
      this.#dateFromChangeHandler,
      { maxDate: this._state.dateTo }
    );
    this.#endDatepicker = this.#createDatepicker(
      endDateInput,
      this._state.dateTo,
      this.#dateToChangeHandler,
      { minDate: this._state.dateFrom }
    );
  }

  static parsePointToState(point, destination, allOffersByType, destinations) {
    return { ...point, destination, allOffersByType, destinations };
  }
}
