// utils/imageFallback.js
export const getOptimizedImageUrl = (url, width = 500, height = 500) => {
  // For Unsplash images, we can optimize the URL
  if (url.includes('unsplash.com')) {
    return `${url}&w=${width}&h=${height}&fit=crop&auto=format&q=80`;
  }
  return url;
};

export const addImageFallback = (e) => {
  e.target.src = 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=500&h=500&fit=crop&auto=format';
  e.target.alt = 'Product image not available';
};