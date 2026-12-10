import { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text } from 'react-native';

import BaseContainer from '../components/BaseContainer';
import ScreenTitle from '../components/ScreenTitle';
import VisitedPlaceCard from '../components/VisitedPlaceCard';
import useTheme from '../theme/useTheme';

import { getVisitedPlaces } from '../service/places.services';

export default function VisitedPlacesScreen({ navigation }) {
  const { theme } = useTheme();
  const [places, setPlaces] = useState(null)

  useEffect(() => {

    getVisitedPlaces().then(dados => {
      setPlaces(dados)
    })
  })

  return (

    <BaseContainer>
      <ScreenTitle value="Lugares Visitados" />
      <FlatList
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.list}
        data={places}
        keyExtractor={(place) => String(place.id)}
        numColumns={2}
        ListEmptyComponent={
          <Text style={[styles.emptyMessage, { color: theme.colors.muted }]}>
            Seus lugares visitados aparecerão aqui.
          </Text>
        }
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
                navigation.navigate('VisitedPlaceDetailsScreen', {
                  placeId: place.id,
                  place,
                })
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
  emptyMessage: {
    fontSize: 14,
    paddingVertical: 24,
    textAlign: 'center',
  },
});
