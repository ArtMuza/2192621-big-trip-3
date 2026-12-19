import { getRandomInteger, getRandomArrayElement } from '../utils/common.js';
import { POINT_TYPES } from '../const.js';
import { mockDestinations } from './destination.js';
import { mockOffers } from './offer.js';

const MIN_PRICE = 1;
const MAX_PRICE = 1000;
const MIN_OFFERS = 0;
const MAX_OFFERS = 3;

const generatePoint = (id) => {
  const type = getRandomArrayElement(POINT_TYPES);
  const destination = getRandomArrayElement(mockDestinations);
  const offersForType = mockOffers[type] || [];
  const offerIds = [...offersForType]
    .sort(() => Math.random() - 0.5)
    .slice(MIN_OFFERS, getRandomInteger(MIN_OFFERS, Math.min(MAX_OFFERS, offersForType.length)))
    .map((offer) => offer.id);

  return {
    id,
    type,
    destinationId: destination.id,
    dateFrom: new Date(2019, 2, 18 + id, 10, 30),
    dateTo: new Date(2019, 2, 18 + id, 11, 30 + id * 10),
    basePrice: getRandomInteger(MIN_PRICE, MAX_PRICE),
    offerIds,
    isFavorite: Boolean(getRandomArrayElement([true, false]))
  };
};

export { generatePoint };
