import SortView from '../view/sort-view.js';
import FilterView from '../view/filter-view.js';
import PointListView from '../view/point-list-view.js';
import PointView from '../view/point-view.js';
import EditFormView from '../view/edit-form-view.js';
import { render, RenderPosition } from '../render.js';

export default class BoardPresenter {
  constructor({ boardContainer, filterContainer, pointsModel }) {
    this.boardContainer = boardContainer;
    this.filterContainer = filterContainer;
    this.pointListComponent = new PointListView();
    this.pointsModel = pointsModel;
  }

  getPointData(point) {
    return {
      point,
      destination: this.pointsModel.getDestinationById(point.destinationId),
      offers: this.pointsModel.getOffersByIds(point.offerIds)
    };
  }

  init() {
    this.boardPoints = [...this.pointsModel.getPoints()];

    render(new FilterView(), this.filterContainer);
    render(new SortView(), this.boardContainer);

    const firstPoint = this.boardPoints[0];
    const firstDestination = this.pointsModel.getDestinationById(firstPoint.destinationId);
    const allOffersForFirstPoint = this.pointsModel.getOffersByType(firstPoint.type);

    render(this.pointListComponent, this.boardContainer);

    render(new EditFormView({
      point: firstPoint,
      destination: firstDestination,
      offers: allOffersForFirstPoint
    }), this.pointListComponent.getElement(), RenderPosition.AFTERBEGIN);

    for (let i = 0; i < this.boardPoints.length; i++) {
      render(new PointView(this.getPointData(this.boardPoints[i])), this.pointListComponent.getElement());
    }
  }
}
