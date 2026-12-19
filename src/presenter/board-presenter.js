import SortView from '../view/sort-view.js';
import FilterView from '../view/filter-view.js';
import PointListView from '../view/point-list-view.js';
import PointPresenter from '../presenter/point-presenter.js';
import { render } from '../framework/render.js';
import { generateFilter } from '../mock/filter.js';
import NoPointView from '../view/no-point-view.js';
import { updateItem } from '../utils/common.js';
import { sortPointByDay, sortPointByTime, sortPointByPrice } from '../utils/point.js';
import { SortType } from '../const.js';
export default class BoardPresenter {
  #boardContainer = null;
  #filterContainer = null;
  #pointListComponent = new PointListView();
  #pointsModel = null;
  #boardPoints = [];

  #pointPresenters = new Map();

  #currentSortType = SortType.DAY;

  constructor({ boardContainer, filterContainer, pointsModel }) {
    this.#boardContainer = boardContainer;
    this.#filterContainer = filterContainer;
    this.#pointsModel = pointsModel;
  }

  init() {
    this.#boardPoints = [...this.#pointsModel.points];

    this.#sortPoints(SortType.DAY);

    this.#renderBoard();
  }

  #sortPoints(sortType) {
    switch (sortType) {
      case SortType.DAY:
        this.#boardPoints.sort(sortPointByDay);
        break;
      case SortType.TIME:
        this.#boardPoints.sort(sortPointByTime);
        break;
      case SortType.PRICE:
        this.#boardPoints.sort(sortPointByPrice);
        break;
    }
    this.#currentSortType = sortType;
  }

  #renderSort() {
    const sortComponent = new SortView({
      onSortTypeChange: this.#handleSortTypeChange
    });
    render(sortComponent, this.#boardContainer);
  }

  #getPointData(point) {
    return {
      point,
      destination: this.#pointsModel.getDestinationById(point.destinationId),
      offers: {
        selectedOffers: this.#pointsModel.getOffersByIds(point.offerIds),
        allOffers: this.#pointsModel.getOffersByType(point.type)
      }
    };
  }

  #renderPoint(point) {
    const pointData = this.#getPointData(point);

    const pointPresenter = new PointPresenter({
      pointListContainer: this.#pointListComponent.element,
      onDataChange: this.#handlePointChange,
      onModeChange: this.#handleModeChange
    });
    pointPresenter.init(pointData.point, pointData.destination, pointData.offers);
    this.#pointPresenters.set(point.id, pointPresenter);
  }

  #clearPointList() {
    this.#pointPresenters.forEach((presenter) => presenter.destroy());
    this.#pointPresenters.clear();
  }

  #renderPointList() {
    render(this.#pointListComponent, this.#boardContainer);
    this.#boardPoints.forEach((point) => this.#renderPoint(point));
  }

  #renderBoard() {
    const filters = generateFilter(this.#boardPoints);
    render(new FilterView({ filters }), this.#filterContainer);

    if (this.#boardPoints.length === 0) {
      render(new NoPointView(), this.#boardContainer);
      return;
    }

    this.#renderSort();
    this.#renderPointList();
  }

  #handleModeChange = () => {
    this.#pointPresenters.forEach((presenter) => presenter.resetView());
  };

  #handlePointChange = (updatedPoint) => {
    this.#boardPoints = updateItem(this.#boardPoints, updatedPoint);

    const pointData = this.#getPointData(updatedPoint);
    this.#pointPresenters.get(updatedPoint.id)
      .init(pointData.point, pointData.destination, pointData.offers);
  };

  #handleSortTypeChange = (sortType) => {
    if (this.#currentSortType === sortType) {
      return;
    }
    this.#sortPoints(sortType);
    this.#clearPointList();
    this.#renderPointList();
  };
}
