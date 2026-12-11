import { FilterType } from '../const.js';
import AbstractView from '../framework/view/abstract-view.js';
import { capitalize } from '../utils/common.js';

function createFilterItemTemplate(filter) {
  const { type, count } = filter;
  const isChecked = type === FilterType.EVERYTHING;

  return (
    `<div class="trip-filters__filter">
      <input id="filter-${type}"
      class="trip-filters__filter-input
      visually-hidden"
      type="radio"
      name="trip-filter"
      value="${type}"
      ${isChecked ? 'checked' : ''}
      ${count === 0 && type !== FilterType.EVERYTHING ? 'disabled' : ''}>
        <label class="trip-filters__filter-label"
        for="filter-${type}">${capitalize(type)}</label>
    </div>`
  );
}

function createFilterTemplate(filterItems) {
  const filterItemsTemplate = filterItems
    .map((filter) => createFilterItemTemplate(filter))
    .join('');

  return (
    `<form class="trip-filters" action="#" method="get">
    ${filterItemsTemplate}
    <button class="visually-hidden" type="submit">Accept filter</button>
      </form>`
  );
}

export default class FilterView extends AbstractView {
  #filters = null;

  constructor({ filters }) {
    super();
    this.#filters = filters;
  }

  get template() {
    return createFilterTemplate(this.#filters);
  }
}
