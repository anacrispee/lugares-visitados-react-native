import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import useTheme from '../theme/useTheme';

const PLACEHOLDER_IMAGE = require('../../assets/images/placeholders/visited-place-placeholder.png');

export default function VisitedPlaceCard({
    image,
    title,
    description,
    date,
    rating,
    onPress,
}) {
    const { theme } = useTheme();
    const [failedImage, setFailedImage] = useState(null);
    const providedImageSource =
        typeof image === 'string'
            ? image.trim()
                ? { uri: image.trim() }
                : PLACEHOLDER_IMAGE
            : image ?? PLACEHOLDER_IMAGE;
    const imageSource =
        failedImage === image ? PLACEHOLDER_IMAGE : providedImageSource;
    const filledStars = Number.isFinite(rating)
        ? Math.max(0, Math.min(5, Math.round(rating)))
        : 0;

    return (
        <Pressable
            accessibilityLabel={title ? `Abrir detalhes de ${title}` : 'Abrir detalhes do lugar'}
            accessibilityRole="button"
            onPress={onPress}
            style={({ pressed }) => [
                styles.container,
                {
                    backgroundColor: theme.colors.surface,
                    opacity: pressed ? 0.8 : 1,
                },
            ]}
        >
            {imageSource ? (
                <Image
                    onError={() => setFailedImage(image)}
                    source={imageSource}
                    style={styles.image}
                    resizeMode="cover"
                />
            ) : null}
            <View style={styles.content}>
                {title ? (
                    <Text
                        numberOfLines={1}
                        style={[styles.title, { color: theme.colors.text }]}
                    >
                        {title}
                    </Text>
                ) : null}
                {description ? (
                    <Text
                        numberOfLines={1}
                        style={[styles.description, { color: theme.colors.muted }]}
                    >
                        {description}
                    </Text>
                ) : null}
                {date ? (
                    <Text style={[styles.date, { color: theme.colors.muted }]}>
                        {date}
                    </Text>
                ) : null}
                {Number.isFinite(rating) ? (
                    <View
                        accessible
                        accessibilityLabel={`${filledStars} de 5 estrelas`}
                        style={styles.rating}
                    >
                        {Array.from({ length: 5 }, (_, index) => (
                            <Text
                                key={index}
                                style={[
                                    styles.star,
                                    {
                                        color:
                                            index < filledStars
                                                ? theme.colors.amber
                                                : theme.colors.outline,
                                    },
                                ]}
                            >
                                {index < filledStars ? '★' : '☆'}
                            </Text>
                        ))}
                    </View>
                ) : null}
            </View>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    container: {
        borderRadius: 16,
        overflow: 'hidden',
        width: '48.5%',
    },
    image: {
        aspectRatio: 1.6,
        borderRadius: 16,
        width: '100%',
    },
    content: {
        padding: 16,
    },
    title: {
        fontSize: 16,
        fontWeight: '700',
        marginBottom: 4,
    },
    description: {
        fontSize: 12,
        marginBottom: 16,
    },
    date: {
        fontSize: 12,
        marginBottom: 4,
    },
    rating: {
        flexDirection: 'row',
    },
    star: {
        fontSize: 16,
        marginRight: 8,
        fontWeight: '700',
    },
});