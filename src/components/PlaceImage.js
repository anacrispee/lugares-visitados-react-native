import { useState } from 'react';
import { Image } from 'react-native';

const PLACEHOLDER_IMAGE = require('../../assets/images/placeholders/visited-place-placeholder.png');

export default function PlaceImage({
    accessibilityLabel,
    image,
    resizeMode = 'cover',
    style,
}) {
    const [failedImageKey, setFailedImageKey] = useState(null);
    const imageKey =
        typeof image === 'string'
            ? image.trim()
            : image && typeof image === 'object' && 'uri' in image
              ? image.uri
              : image;
    const imageSource =
        typeof image === 'string'
            ? image.trim()
                ? { uri: image.trim() }
                : null
            : image ?? null;
    const source =
        !imageSource || failedImageKey === imageKey
            ? PLACEHOLDER_IMAGE
            : imageSource;

    return (
        <Image
            accessibilityLabel={accessibilityLabel}
            onError={() => setFailedImageKey(imageKey)}
            resizeMode={resizeMode}
            source={source}
            style={style}
        />
    );
}
