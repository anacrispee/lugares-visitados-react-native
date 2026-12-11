import API from './webapi.services';
import { BASE_URL } from './urls';

const VISITED_PLACES_URL = `${BASE_URL}/660/visited-places`;

export const getVisitedPlaces = async () => {
    const response = await API.get(VISITED_PLACES_URL);
    return response.data;
};

export const insertVisitedPlace = async (place) => {
    const response = await API.post(VISITED_PLACES_URL, place);
    return response.data;
};

export const updateVisitedPlace = async (place) => {
    const { id, ...placeData } = place;
    const response = await API.patch(`${VISITED_PLACES_URL}/${id}`, placeData);
    return response.data;
};

export const deleteVisitedPlace = async (id) => {
    const response = await API.delete(`${VISITED_PLACES_URL}/${id}`);
    return response.data;
};