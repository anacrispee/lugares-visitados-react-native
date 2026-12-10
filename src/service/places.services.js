import API from './webapi.services';
import { BASE_URL } from './urls';

export const getVisitedPlaces = async (param) => {
    try {
        return await API.get(`${BASE_URL}/visited-places`).then(
            response => {
                return response.data;
            },
            error => {
                console.log(error);
                return null;
            }
        );
    } catch (error) {
        console.log(error);
        return error;
    }
}

export const insertVisitedPlace = async (param) => {
    try {
        return await API.post(`${BASE_URL}/visited-places`, param).then(
            response => {
                return response.data;
            },
            error => {
                console.log(error);
                return null;
            }
        );
    } catch (error) {
        console.log(error);
        return error;
    }
}

export const updateVisitedPlace = async (param) => {
    try {
        return await API.patch(`${BASE_URL}/visited-places/${param.id}`, put).then(
            response => {
                return response.data;
            },
            error => {
                console.log(error);
                return null;
            }
        );
    } catch (error) {
        console.log(error);
        return error;
    }
}


export const deleteVisitedPlace = async (param) => {
    try {
        return await API.delete(`${BASE_URL}/visited-places/${id}`, param).then(
            response => {
                return response.data;
            },
            error => {
                console.log(error);
                return null;
            }
        );
    } catch (error) {
        console.log(error);
        return error;
    }
}