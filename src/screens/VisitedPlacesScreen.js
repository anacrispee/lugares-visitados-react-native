import { useEffect } from 'react';
import { Text, Button } from 'react-native';

import BaseContainer from '../components/BaseContainer';

import {
  insertVisitedPlace,
  getAllVisitedPlaces,
} from '../database/placesRepository';

export default function VisitedPlacesScreen({ navigation }) {
  useEffect(() => {
    const testDatabase = async () => {
      const testPlace = {
        name: 'Praia do Rosa',
        city: 'Imbituba',
        state: 'SC',
        country: 'Brasil',
        image: 'praia_do_rosa.jpg',
        date: '2023-06-15',
        rating: 5,
        ratingDescription: 'Lugar incrível!',
      };

      try {
        const existingPlaces = await getAllVisitedPlaces();
        const alreadyInserted = existingPlaces.some(
          (place) =>
            place.name === testPlace.name &&
            place.city === testPlace.city &&
            place.date === testPlace.date
        );

        if (!alreadyInserted) {
          await insertVisitedPlace(testPlace);
        }

        const places = await getAllVisitedPlaces();
        console.log('Todos os lugares visitados:', places);
      } catch (error) {
        console.error('Erro ao testar o banco de dados:', error);
      }
    };

    testDatabase();
  }, []);

  return (
    <BaseContainer>
      <Text>Lugares Visitados</Text>
      <Button title="Ir para Detalhes do Lugar" onPress={() => navigation.navigate('PlaceDetailsScreen')} />
    </BaseContainer>
  );
}