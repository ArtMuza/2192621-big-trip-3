import { generatePoint } from '../mock/point.js';
import { mockDestinations } from '../mock/destination.js';
import { mockOffers } from '../mock/offer.js';

const POINTS_COUNT = 5;

export default class PointsModel {
  #points = Array.from({ length: POINTS_COUNT }, (_, index) => generatePoint(index + 1));
  #destinations = mockDestinations;
  #offers = mockOffers;

  get points() {
    return this.#points;
  }

  get destinations() {
    return this.#destinations;
  }

  get offers() {
    return this.#offers;
  }

  getDestinationById(id) {
    return this.#destinations.find((destination) => destination.id === id);
  }

  getOffersByIds(ids) {
    const allOffers = Object.values(this.#offers).flat();
    return allOffers.filter((offer) => ids.includes(offer.id));
  }

  getOffersByType(type) {
    return this.#offers[type] || [];
  }
}
