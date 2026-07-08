import { Dimensions } from 'react-native';

export const { width: screenWidth } = Dimensions.get('window');
export const imageSize = 80; // Base size for product images

// Format price safely
export const formatPrice = (price: any): string => {
    if (price === undefined || price === null) {
        return 'Prix non disponible';
    }

    if (typeof price === 'string') {
        const numPrice = parseFloat(price);
        return isNaN(numPrice) ? 'Prix non disponible' : `${numPrice.toFixed(2)} €`;
    }

    if (typeof price === 'number') {
        return `${price.toFixed(2)} €`;
    }

    return 'Prix non disponible';
};

// Function to get resized image URL
export const getResizedImageUrl = (originalUrl: string | undefined, width: number = 200, height: number = 200): string => {
    if (!originalUrl) return '';

    // If using a service like Cloudinary:
    // return originalUrl.replace('/upload/', `/upload/w_${width},h_${height},c_fill/`);

    // If your API has a resize parameter:
    // return `${originalUrl}?width=${width}&height=${height}`;

    // If no image resizing service is available, return original URL:
    return originalUrl;
};
