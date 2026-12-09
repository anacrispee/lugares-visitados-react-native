import { useEffect, useState } from 'react';
import { FlatList, StyleSheet } from 'react-native';

import BaseContainer from '../components/BaseContainer';
import ScreenTitle from '../components/ScreenTitle';
import VisitedPlaceCard from '../components/VisitedPlaceCard';
import { getAllVisitedPlaces } from '../database/placesRepository';
import useTheme from '../theme/useTheme';

export default function VisitedPlacesScreen({ navigation }) {
  const { theme } = useTheme();
  const [places, setPlaces] = useState([]);

  useEffect(() => {
    let isMounted = true;

    const loadPlaces = async () => {
      try {
        const visitedPlaces = await getAllVisitedPlaces();
        if (isMounted) setPlaces(visitedPlaces);
      } catch (error) {
        console.error('Não foi possível carregar os lugares visitados:', error);
      }
    };

    loadPlaces();
    return () => {
      isMounted = false;
    };
  }, []);

  return (

    <BaseContainer>
      <ScreenTitle value="Lugares Visitados" />
      <FlatList
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.list}
        data={places}
        keyExtractor={(place) => String(place.id)}
        numColumns={2}
        renderItem={({ item: place }) => {
          const description = [
            [place.city, place.state].filter(Boolean).join(', '),
            place.country,
          ]
            .filter(Boolean)
            .join(' · ');

          return (
            <VisitedPlaceCard
              date={place.date}
              description={description}
              image={place.image}
              onPress={() =>
                navigation.navigate('PlaceDetailsScreen', { placeId: place.id })
              }
              rating={place.rating}
              title={place.name}
            />
          );
        }}
        showsVerticalScrollIndicator={false}
        style={{ backgroundColor: theme.colors.bg }}
      />
    </BaseContainer>
  );
}

const styles = StyleSheet.create({
  list: {
    paddingTop: 16,
    paddingBottom: 16,
  },
  row: {
    justifyContent: 'space-between',
  },
});
