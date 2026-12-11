import { useState } from 'react';
import { CommonActions } from '@react-navigation/native';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

import AppAlert from '../components/AppAlert';
import PlaceImage from '../components/PlaceImage';
import PrimaryButton from '../components/PrimaryButton';
import useTheme from '../theme/useTheme';

import {
  insertVisitedPlace,
  updateVisitedPlace,
} from '../service/places.services';

function formatDateForInput(value) {
  const text = String(value ?? '').trim();
  if (!text) return '';
  if (/^\d{2}\/\d{2}\/\d{4}$/.test(text)) return text;

  const isoDate = /^(\d{4})-(\d{2})-(\d{2})/.exec(text);
  return isoDate ? `${isoDate[3]}/${isoDate[2]}/${isoDate[1]}` : text;
}

function formatDateForApi(value) {
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value.trim());
  return match ? `${match[3]}-${match[2]}-${match[1]}` : value.trim();
}

function FormField({
  autoCapitalize,
  error,
  keyboardType,
  label,
  multiline = false,
  onChangeText,
  placeholder,
  style,
  value,
}) {
  const { theme } = useTheme();

  return (
    <View style={[styles.fieldContainer, style]}>
      <View
        style={[
          styles.field,
          multiline && styles.notesField,
          {
            borderColor: error ? theme.colors.error : theme.colors.outline,
            borderWidth: error ? 2 : 1,
          },
        ]}
      >
        <Text
          style={[
            styles.fieldLabel,
            { color: error ? theme.colors.error : theme.colors.muted },
          ]}
        >
          {label}
        </Text>
        <TextInput
          accessibilityHint={error}
          accessibilityLabel={label}
          autoCapitalize={autoCapitalize}
          keyboardType={keyboardType}
          multiline={multiline}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={theme.colors.muted}
          style={[
            styles.fieldInput,
            multiline && styles.notesInput,
            { color: theme.colors.text },
          ]}
          value={value}
        />
      </View>
      {error ? (
        <Text style={[styles.fieldError, { color: theme.colors.error }]}>
          {error}
        </Text>
      ) : null}
    </View>
  );
}

function getDateValidationError(value) {
  if (!value.trim()) return null;

  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value.trim());
  if (!match) return 'Use uma data válida.';

  const day = Number(match[1]);
  const month = Number(match[2]);
  const year = Number(match[3]);
  if (year < 1 || month < 1 || month > 12) return 'Use uma data válida.';

  const lastDayOfMonth = new Date(year, month, 0).getDate();
  return day < 1 || day > lastDayOfMonth ? 'Use uma data válida.' : null;
}

export default function AddVisitedPlaceScreen({ navigation, route }) {
  const { theme } = useTheme();
  const place = route.params?.place;
  const isEditing = Boolean(place);
  const initialRating = Number(place?.rating);
  const [name, setName] = useState(place?.name ?? '');
  const [city, setCity] = useState(place?.city ?? '');
  const [state, setState] = useState(place?.state ?? '');
  const [country, setCountry] = useState(place?.country ?? '');
  const [date, setDate] = useState(formatDateForInput(place?.date));
  const [rating, setRating] = useState(
    Number.isFinite(initialRating)
      ? Math.max(0, Math.min(5, Math.round(initialRating)))
      : 0
  );
  const [notes, setNotes] = useState(place?.ratingDescription ?? '');
  const [alert, setAlert] = useState(null);
  const [showValidationErrors, setShowValidationErrors] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const nameError =
    showValidationErrors && !name.trim()
      ? 'Informe o nome do lugar.'
      : null;
  const dateError = showValidationErrors ? getDateValidationError(date) : null;
  const hasValidationErrors = Boolean(nameError || dateError);

  const handleSave = async () => {
    setShowValidationErrors(true);
    if (isSaving || !name.trim() || getDateValidationError(date)) return;

    const placeData = {
      name: name.trim(),
      city: city.trim(),
      state: state.trim(),
      country: country.trim(),
      date: formatDateForApi(date),
      image: place?.image ?? null,
      rating,
      ratingDescription: notes.trim(),
    };

    setIsSaving(true);
    try {
      const savedPlace = isEditing
        ? await updateVisitedPlace({ id: place.id, ...placeData })
        : await insertVisitedPlace(placeData);

      if (isEditing && route.params?.detailsRouteKey) {
        const updatedPlace = {
          ...place,
          ...placeData,
          ...(savedPlace && typeof savedPlace === 'object' ? savedPlace : {}),
        };
        navigation.dispatch({
          ...CommonActions.setParams({ place: updatedPlace }),
          source: route.params.detailsRouteKey,
        });
      }

      navigation.goBack();
    } catch (error) {
      console.error('Não foi possível salvar o lugar visitado:', error);
      setAlert({
        title: 'Erro ao salvar',
        message: 'Não foi possível salvar este lugar. Tente novamente.',
      });
    } finally {
      setIsSaving(false);
    }
  };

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
            style={styles.backButton}
          >
            <Text style={[styles.backIcon, { color: theme.colors.primary }]}>
              ‹
            </Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            onPress={() => navigation.goBack()}
            style={styles.cancelButton}
          >
            <Text style={[styles.cancelText, { color: theme.colors.primary }]}>
              Cancelar
            </Text>
          </Pressable>
        </View>

        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Text style={[styles.title, { color: theme.colors.text }]}>
            {isEditing ? 'Editar lugar' : 'Novo lugar'}
          </Text>

          <View style={styles.photosRow}>
            <Pressable
              accessibilityLabel={place?.image ? 'Alterar foto' : 'Adicionar fotos'}
              accessibilityRole="button"
              onPress={() =>
                setAlert({
                  title: 'Fotos',
                  message: 'A seleção de fotos será adicionada posteriormente.',
                })
              }
              style={[
                styles.photosButton,
                { borderColor: theme.colors.outline },
              ]}
            >
              {place?.image ? (
                <PlaceImage
                  accessibilityLabel={`Foto de ${place.name}`}
                  image={place.image}
                  style={styles.photoPreview}
                />
              ) : (
                <Text style={[styles.photoIcon, { color: theme.colors.primary }]}>
                  ▧
                </Text>
              )}
              <Text style={[styles.photosLabel, { color: theme.colors.primary }]}>
                Fotos
              </Text>
            </Pressable>
            <View style={styles.photosDescription}>
              <Text style={[styles.photosTitle, { color: theme.colors.text }]}>
                {place?.image ? 'Foto atual' : 'Adicione suas fotos'}
              </Text>
              <Text style={[styles.photosHint, { color: theme.colors.muted }]}>
                Até 10 fotos · opcional
              </Text>
            </View>
          </View>

          <FormField
            autoCapitalize="words"
            error={nameError}
            label="Nome *"
            onChangeText={setName}
            placeholder="Ex.: Lençóis Maranhenses"
            value={name}
          />

          <View style={styles.fieldsRow}>
            <FormField
              autoCapitalize="words"
              error={null}
              label="Cidade"
              onChangeText={setCity}
              placeholder="Ex.: Barreirinhas"
              style={styles.halfField}
              value={city}
            />
            <FormField
              autoCapitalize="words"
              error={null}
              label="Estado"
              onChangeText={setState}
              placeholder="Ex.: Maranhão"
              style={styles.halfField}
              value={state}
            />
          </View>

          <FormField
            autoCapitalize="words"
            error={null}
            label="País"
            onChangeText={setCountry}
            placeholder="Ex.: Brasil"
            value={country}
          />
          <FormField
            error={dateError}
            label="Data"
            keyboardType="numbers-and-punctuation"
            onChangeText={setDate}
            placeholder="dd/mm/aaaa"
            value={date}
          />

          <View style={styles.ratingSection}>
            <Text style={[styles.ratingLabel, { color: theme.colors.muted }]}>
              Sua avaliação
            </Text>
            <View style={styles.stars}>
              {Array.from({ length: 5 }, (_, index) => {
                const selected = index < rating;
                return (
                  <Pressable
                    accessibilityLabel={`${index + 1} ${index === 0 ? 'estrela' : 'estrelas'
                      }`}
                    accessibilityRole="button"
                    accessibilityState={{ selected }}
                    key={index}
                    onPress={() => setRating(index + 1)}
                    style={styles.starButton}
                  >
                    <Text
                      style={[
                        styles.star,
                        {
                          color: selected
                            ? theme.colors.amber
                            : theme.colors.muted,
                        },
                      ]}
                    >
                      {selected ? '★' : '☆'}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>

          <FormField
            label="Notas"
            multiline
            onChangeText={setNotes}
            placeholder="O que tornou esse lugar especial?"
            value={notes}
          />

          <PrimaryButton
            disabled={isSaving}
            onPress={handleSave}
            style={styles.saveButton}
            title={
              isSaving
                ? 'Salvando...'
                : isEditing
                  ? 'Salvar alterações'
                  : 'Salvar'
            }
          />
          {hasValidationErrors ? (
            <Text style={[styles.formError, { color: theme.colors.error }]}>
              Revise os campos destacados para continuar.
            </Text>
          ) : null}
        </ScrollView>
      </View>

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
    height: 44,
    justifyContent: 'space-between',
  },
  backButton: {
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
  cancelButton: {
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 44,
    paddingHorizontal: 4,
  },
  cancelText: {
    fontSize: 14,
  },
  content: {
    paddingBottom: 16,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    marginBottom: 24,
    marginTop: 8,
  },
  photosRow: {
    alignItems: 'center',
    flexDirection: 'row',
    marginBottom: 12,
  },
  photosButton: {
    alignItems: 'center',
    borderRadius: 16,
    borderWidth: 1,
    height: 80,
    justifyContent: 'center',
    width: 88,
  },
  photoIcon: {
    fontSize: 26,
    lineHeight: 30,
  },
  photoPreview: {
    borderRadius: 8,
    height: 40,
    marginBottom: 2,
    width: 40,
  },
  photosLabel: {
    fontSize: 12,
  },
  photosDescription: {
    marginLeft: 12,
  },
  photosTitle: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
  },
  photosHint: {
    fontSize: 12,
  },
  field: {
    borderRadius: 4,
    height: 56,
    justifyContent: 'center',
    paddingHorizontal: 10,
  },
  fieldContainer: {
    marginBottom: 12,
  },
  fieldLabel: {
    fontSize: 11,
    marginBottom: 2,
  },
  fieldInput: {
    fontSize: 14,
    minHeight: 20,
    padding: 0,
  },
  fieldError: {
    fontSize: 12,
    marginTop: 4,
  },
  fieldsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  halfField: {
    flex: 1,
  },
  ratingSection: {
    marginBottom: 12,
  },
  ratingLabel: {
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 4,
  },
  stars: {
    flexDirection: 'row',
  },
  starButton: {
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
    minHeight: 32,
    minWidth: 34,
  },
  star: {
    fontSize: 30,
    lineHeight: 34,
  },
  notesField: {
    height: 72,
    justifyContent: 'flex-start',
    paddingTop: 8,
  },
  notesInput: {
    flex: 1,
    textAlignVertical: 'top',
  },
  saveButton: {
    marginTop: 0,
  },
  formError: {
    fontSize: 12,
    marginTop: 10,
  },
});
