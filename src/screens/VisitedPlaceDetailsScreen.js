import { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

import AppAlert from '../components/AppAlert';
import ConfirmationDialog from '../components/ConfirmationDialog';
import PlaceImage from '../components/PlaceImage';
import useTheme from '../theme/useTheme';
import { deleteVisitedPlace } from '../service/places.services';

function formatVisitDate(value) {
  if (!value) return 'Data não informada';

  const date = new Date(value.includes('T') ? value : `${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return value;

  return new Intl.DateTimeFormat('pt-BR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

export default function VisitedPlaceDetailsScreen({ navigation, route }) {
  const { theme } = useTheme();
  const place = route.params?.place;
  const [menuVisible, setMenuVisible] = useState(false);
  const [deleteDialogVisible, setDeleteDialogVisible] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [alert, setAlert] = useState(null);
  // TODO: buscar o registro pela API usando o placeId recebido pela rota.

  const handleConfirmDelete = async () => {
    if (place?.id == null) {
      setDeleteDialogVisible(false);
      setAlert({
        title: 'Registro indisponível',
        message: 'Não foi possível identificar este lugar para excluí-lo.',
      });
      return;
    }

    setIsDeleting(true);
    try {
      await deleteVisitedPlace(place.id);
      setDeleteDialogVisible(false);
      setIsDeleting(false);
      navigation.goBack();
    } catch (error) {
      console.error('Não foi possível excluir o lugar visitado:', error);
      setDeleteDialogVisible(false);
      setIsDeleting(false);
      setAlert({
        title: 'Erro ao excluir',
        message: 'Não foi possível excluir este lugar. Tente novamente.',
      });
    }
  };

  const rating =
    place?.rating !== null && place?.rating !== undefined
      ? Math.max(0, Math.min(5, Math.round(Number(place.rating))))
      : 0;
  const location = [
    [place?.city, place?.state].filter(Boolean).join(', '),
    place?.country,
  ]
    .filter(Boolean)
    .join(' · ');

  return (
    <SafeAreaView
      edges={['top', 'bottom']}
      style={[styles.safeArea, { backgroundColor: theme.colors.bg }]}
    >
      <StatusBar style="dark" />
      <View style={styles.screen}>
        <View style={styles.topBar}>
          <Pressable
            accessibilityLabel="Voltar"
            accessibilityRole="button"
            hitSlop={12}
            onPress={() => navigation.goBack()}
            style={styles.iconButton}
          >
            <Text style={[styles.backIcon, { color: theme.colors.primary }]}>
              ‹
            </Text>
          </Pressable>
          <Pressable
            accessibilityLabel="Mais opções"
            accessibilityRole="button"
            accessibilityState={{ expanded: menuVisible }}
            hitSlop={12}
            onPress={() => setMenuVisible((visible) => !visible)}
            style={styles.iconButton}
          >
            <Text style={[styles.moreIcon, { color: theme.colors.primary }]}>
              ⋮
            </Text>
          </Pressable>
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <Text style={[styles.screenTitle, { color: theme.colors.text }]}>
            Seu registro
          </Text>

          {place ? (
            <>
              <PlaceImage
                accessibilityLabel={`Foto de ${place.name}`}
                image={place.image}
                style={styles.placeImage}
              />
              <View
                style={styles.pagination}
              >
                <View
                  style={[
                    styles.activePage,
                    { backgroundColor: theme.colors.primary },
                  ]}
                />
                <View
                  style={[
                    styles.pageDot,
                    { backgroundColor: theme.colors.outline },
                  ]}
                />
                <View
                  style={[
                    styles.pageDot,
                    { backgroundColor: theme.colors.outline },
                  ]}
                />
              </View>

              <Text style={[styles.placeName, { color: theme.colors.text }]}>
                {place.name}
              </Text>
              {location ? (
                <Text style={[styles.location, { color: theme.colors.muted }]}>
                  {location}
                </Text>
              ) : (
                <Text style={[styles.memory, { color: theme.colors.muted }]}>
                  Registro indisponível.
                </Text>
              )}

              <View style={styles.metadata}>
                <View style={styles.metadataColumn}>
                  <Text
                    style={[styles.metadataLabel, { color: theme.colors.muted }]}
                  >
                    DATA DA VISITA
                  </Text>
                  <Text style={[styles.metadataValue, { color: theme.colors.text }]}>
                    {formatVisitDate(place.date)}
                  </Text>
                </View>
                <View style={styles.metadataColumn}>
                  <Text
                    style={[styles.metadataLabel, { color: theme.colors.muted }]}
                  >
                    SUA AVALIAÇÃO
                  </Text>
                  <View
                    accessible
                    accessibilityLabel={`${rating} de 5 estrelas`}
                    style={styles.rating}
                  >
                    {Array.from({ length: 5 }, (_, index) => (
                      <Text
                        key={index}
                        style={[
                          styles.star,
                          {
                            color:
                              index < rating
                                ? theme.colors.amber
                                : theme.colors.outline,
                          },
                        ]}
                      >
                        ★
                      </Text>
                    ))}
                  </View>
                </View>
              </View>

              <Text style={[styles.memoryTitle, { color: theme.colors.text }]}>
                O que ficou na memória
              </Text>
              <Text style={[styles.memory, { color: theme.colors.text }]}>
                {place.ratingDescription || 'Nenhuma memória adicionada.'}
              </Text>
            </>
          ) : null}
        </ScrollView>

        <View
          accessibilityRole="text"
          style={[styles.savedMessage, { backgroundColor: theme.colors.text }]}
        >
          <Text style={[styles.savedMessageText, { color: theme.colors.surface }]}>
            Lugar salvo no seu diário
          </Text>
        </View>

        {menuVisible ? (
          <View style={styles.menuLayer}>
            <Pressable
              accessibilityLabel="Fechar opções"
              onPress={() => setMenuVisible(false)}
              style={StyleSheet.absoluteFill}
            />
            <View
              accessibilityRole="menu"
              style={[
                styles.menu,
                {
                  backgroundColor: theme.colors.surface,
                  shadowColor: theme.colors.text,
                },
              ]}
            >
              <Pressable
                accessibilityRole="menuitem"
                onPress={() => {
                  setMenuVisible(false);
                  navigation.navigate('AddVisitedPlaceScreen', {
                    place,
                    detailsRouteKey: route.key,
                  });
                }}
                style={styles.menuItem}
              >
                <Text style={[styles.menuText, { color: theme.colors.text }]}>
                  Editar
                </Text>
              </Pressable>
              <Pressable
                accessibilityRole="menuitem"
                onPress={() => {
                  setMenuVisible(false);
                  setDeleteDialogVisible(true);
                }}
                style={styles.menuItem}
              >
                <Text style={[styles.menuText, { color: theme.colors.error }]}>
                  Excluir
                </Text>
              </Pressable>
            </View>
          </View>
        ) : null}
      </View>

      <ConfirmationDialog
        cancelLabel="Cancelar"
        confirmLabel={isDeleting ? 'Excluindo...' : 'Excluir'}
        confirmDisabled={isDeleting}
        destructive
        message={`“${place?.name ?? 'Este lugar'}” e suas fotos serão removidos do diário. Esta ação não pode ser desfeita.`}
        onCancel={() => setDeleteDialogVisible(false)}
        onConfirm={handleConfirmDelete}
        title="Excluir este lugar?"
        visible={deleteDialogVisible}
      />
      <AppAlert
        message={alert?.message ?? ''}
        onClose={() => setAlert(null)}
        title={alert?.title ?? ''}
        visible={Boolean(alert)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  screen: {
    flex: 1,
    paddingHorizontal: 16,
  },
  topBar: {
    alignItems: 'center',
    flexDirection: 'row',
    height: 48,
    justifyContent: 'space-between',
  },
  iconButton: {
    alignItems: 'center',
    height: 44,
    justifyContent: 'center',
    width: 40,
  },
  backIcon: {
    fontSize: 36,
    fontWeight: '300',
    lineHeight: 40,
  },
  moreIcon: {
    fontSize: 28,
    fontWeight: '700',
    lineHeight: 34,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  screenTitle: {
    fontSize: 26,
    fontWeight: '700',
    marginBottom: 24,
    marginTop: 8,
  },
  placeImage: {
    aspectRatio: 1.62,
    borderRadius: 16,
    width: '100%',
  },
  pagination: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 6,
    height: 32,
    justifyContent: 'center',
  },
  activePage: {
    borderRadius: 99,
    height: 6,
    width: 16,
  },
  pageDot: {
    borderRadius: 99,
    height: 6,
    width: 6,
  },
  placeName: {
    fontSize: 25,
    fontWeight: '700',
    marginBottom: 16,
    marginTop: 8,
  },
  location: {
    fontSize: 14,
    marginBottom: 18,
  },
  metadata: {
    flexDirection: 'row',
    marginBottom: 18,
  },
  metadataColumn: {
    flex: 1,
  },
  metadataLabel: {
    fontSize: 10,
    fontWeight: '500',
    marginBottom: 4,
  },
  metadataValue: {
    fontSize: 14,
  },
  rating: {
    flexDirection: 'row',
    gap: 4,
  },
  star: {
    fontSize: 19,
    lineHeight: 21,
  },
  memoryTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 16,
  },
  memory: {
    fontSize: 16,
    lineHeight: 22,
  },
  savedMessage: {
    borderRadius: 4,
    justifyContent: 'center',
    marginBottom: 16,
    minHeight: 48,
    paddingHorizontal: 16,
  },
  savedMessageText: {
    fontSize: 14,
  },
  menuLayer: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 2,
  },
  menu: {
    borderRadius: 5,
    elevation: 8,
    position: 'absolute',
    right: 0,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.18,
    shadowRadius: 10,
    top: 56,
    width: 176,
  },
  menuItem: {
    height: 42,
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  menuText: {
    fontSize: 16,
  },
});
