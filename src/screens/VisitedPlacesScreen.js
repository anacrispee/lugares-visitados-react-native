import { useCallback, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';

import AppAlert from '../components/AppAlert';
import BaseContainer from '../components/BaseContainer';
import ScreenTitle from '../components/ScreenTitle';
import VisitedPlaceCard from '../components/VisitedPlaceCard';
import useTheme from '../theme/useTheme';

import { getVisitedPlaces } from '../service/places.services';

export default function VisitedPlacesScreen({ navigation }) {
  const { theme } = useTheme();
  const [places, setPlaces] = useState([]);
  const [alert, setAlert] = useState(null);

  useFocusEffect(
    useCallback(() => {
      let isActive = true;

      const loadPlaces = async () => {
        try {
          const visitedPlaces = await getVisitedPlaces();
          if (!Array.isArray(visitedPlaces)) {
            throw new Error('A API retornou uma lista inválida de lugares.');
          }
          if (isActive) setPlaces(visitedPlaces);
        } catch (error) {
          console.error('Não foi possível carregar os lugares visitados:', error);
          if (isActive) {
            setAlert({
              title: 'Erro ao carregar',
              message: 'Não foi possível carregar seus lugares. Tente novamente.',
            });
          }
        }
      };

      loadPlaces();
      return () => {
        isActive = false;
      };
    }, [])
  );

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
      <Pressable
        accessibilityLabel="Adicionar novo lugar visitado"
        accessibilityRole="button"
        hitSlop={8}
        onPress={() => navigation.navigate('AddVisitedPlaceScreen')}
        style={({ pressed }) => [
          styles.addPlaceButton,
          {
            backgroundColor: theme.colors.primaryContainer,
            opacity: pressed ? 0.8 : 1,
          },
        ]}
      >
        <Text style={[styles.addPlaceIcon, { color: theme.colors.primary }]}>
          +
        </Text>
      </Pressable>
      <AppAlert
        message={alert?.message ?? ''}
        onClose={() => setAlert(null)}
        title={alert?.title ?? ''}
        visible={Boolean(alert)}
      />
    </BaseContainer>
  );
}

const styles = StyleSheet.create({
  list: {
    paddingTop: 16,
    paddingBottom: 80,
  },
  row: {
    justifyContent: 'space-between',
  },
  emptyMessage: {
    fontSize: 14,
    paddingVertical: 24,
    textAlign: 'center',
  },
  addPlaceButton: {
    alignItems: 'center',
    borderRadius: 16,
    bottom: 4,
    elevation: 3,
    height: 56,
    justifyContent: 'center',
    position: 'absolute',
    right: 4,
    width: 56,
  },
  addPlaceIcon: {
    fontSize: 32,
    fontWeight: '300',
    lineHeight: 36,
  },
});
