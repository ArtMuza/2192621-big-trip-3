import SortView from '../view/sort-view.js';
import FilterView from '../view/filter-view.js';
import PointListView from '../view/point-list-view.js';
import PointPresenter from '../presenter/point-presenter.js';
import { render } from '../framework/render.js';
import { generateFilter } from '../mock/filter.js';
import NoPointView from '../view/no-point-view.js';
import { updateItem } from '../utils/common.js';
export default class BoardPresenter {
  #boardContainer = null;
  #filterContainer = null;
  #pointListComponent = new PointListView();
  #pointsModel = null;
  #boardPoints = [];

  #pointPresenters = new Map();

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

  #handleModeChange = () => {
    this.#pointPresenters.forEach((presenter) => presenter.resetView());
  };

  #handlePointChange = (updatedPoint) => {
    this.#boardPoints = updateItem(this.#boardPoints, updatedPoint);

    const pointData = this.#getPointData(updatedPoint);
    this.#pointPresenters.get(updatedPoint.id)
      .init(pointData.point, pointData.destination, pointData.offers);
  };
}
