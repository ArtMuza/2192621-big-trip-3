import { getRandomInteger, getRandomArrayElement } from '../utils/common.js';
import { CITIES, LOREM_SENTENCES } from '../const.js';

const MIN_PHOTOS = 1;
const MAX_PHOTOS = 3;
const MIN_PHOTO_ID = 1;
const MAX_PHOTO_ID = 1000;
const MIN_SENTENCES = 1;
const MAX_SENTENCES = 5;

const getRandomDescription = () => {
  const sentencesCount = getRandomInteger(MIN_SENTENCES, MAX_SENTENCES);
  return Array.from({ length: sentencesCount }, () => getRandomArrayElement(LOREM_SENTENCES)).join(' ');
};

const mockDestinations = CITIES.map((city, index) => ({
  id: index + 1,
  name: city,
  description: getRandomDescription(),
  pictures: Array.from({ length: getRandomInteger(MIN_PHOTOS, MAX_PHOTOS) }, () => ({
    src: `https://loremflickr.com/248/152?random=${getRandomInteger(MIN_PHOTO_ID, MAX_PHOTO_ID)}`,
    description: `View of ${city}`
  }))
}));

export { mockDestinations };
