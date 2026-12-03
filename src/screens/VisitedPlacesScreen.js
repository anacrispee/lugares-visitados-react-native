import { View, Text, Button } from 'react-native';

import BaseContainer from '../components/BaseContainer';

export default function VisitedPlacesScreen({ navigation }) {
  return (
    <BaseContainer>
      <Text>Lugares Visitados</Text>
      <Button title="Ir para Detalhes do Lugar" onPress={() => navigation.navigate('PlaceDetailsScreen')} />
    </BaseContainer>
  );
}