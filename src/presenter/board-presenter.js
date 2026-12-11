import SortView from '../view/sort-view.js';
import FilterView from '../view/filter-view.js';
import PointListView from '../view/point-list-view.js';
import PointView from '../view/point-view.js';
import EditFormView from '../view/edit-form-view.js';
import { render, replace } from '../framework/render.js';
import { generateFilter } from '../mock/filter.js';
import NoPointView from '../view/no-point-view.js';

const ESCAPE_KEY = 'Escape';

export default class BoardPresenter {
  #boardContainer = null;
  #filterContainer = null;
  #pointListComponent = new PointListView();
  #pointsModel = null;
  #boardPoints = [];

  constructor({ boardContainer, filterContainer, pointsModel }) {
    this.#boardContainer = boardContainer;
    this.#filterContainer = filterContainer;
    this.#pointsModel = pointsModel;
  }

  init() {
    this.#boardPoints = [...this.#pointsModel.points];
    this.#renderBoard();
  }

  #renderBoard() {
    const filters = generateFilter(this.#boardPoints);
    render(new FilterView({ filters }), this.#filterContainer);

    if (this.#boardPoints.length === 0) {
      render(new NoPointView(), this.#boardContainer);
      return;
    }

    render(new SortView(), this.#boardContainer);

    render(this.#pointListComponent, this.#boardContainer);

    for (let i = 0; i < this.#boardPoints.length; i++) {
      this.#renderPoint(this.#boardPoints[i]);
    }
  }

  #getPointData(point) {
    return {
      point,
      destination: this.#pointsModel.getDestinationById(point.destinationId),
      selectedOffers: this.#pointsModel.getOffersByIds(point.offerIds),
      allOffers: this.#pointsModel.getOffersByType(point.type)
    };
  }

  #renderPoint(point) {
    const pointData = this.#getPointData(point);

    const escKeyDownHandler = (evt) => {
      if (evt.key === ESCAPE_KEY) {
        evt.preventDefault();
        closeForm();
      }
    };

    const pointComponent = new PointView({
      point: pointData.point,
      destination: pointData.destination,
      offers: pointData.selectedOffers,
      onRollupClick: () => {
        replaceCardToForm();
        document.addEventListener('keydown', escKeyDownHandler);
      }
    });

    const pointEditComponent = new EditFormView({
      point: pointData.point,
      destination: pointData.destination,
      offers: pointData.allOffers,
      onFormSubmit: () => {
        closeForm();
      },
      onRollupClick: () => {
        closeForm();
      }
    });

    function replaceCardToForm() {
      replace(pointEditComponent, pointComponent);
    }

    function replaceFormToCard() {
      replace(pointComponent, pointEditComponent);
    }

    function closeForm() {
      replaceFormToCard();
      document.removeEventListener('keydown', escKeyDownHandler);
    }

    render(pointComponent, this.#pointListComponent.element);
  }
}
