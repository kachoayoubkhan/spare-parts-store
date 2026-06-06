export function resolveImageUrl(imageUrl) {
  if (!imageUrl) {
    return null;
  }

  const normalizedPath = imageUrl.replace(/\\/g, "/").trim();

  if (
    normalizedPath.startsWith("http://") ||
    normalizedPath.startsWith("https://") ||
    normalizedPath.startsWith("data:")
  ) {
    return normalizedPath;
  }

  if (normalizedPath.startsWith("/")) {
    return normalizedPath;
  }

  if (normalizedPath.startsWith("src/assets/")) {
    return `/products/${normalizedPath.replace("src/assets/", "")}`;
  }

  if (normalizedPath.startsWith("products/")) {
    return `/${normalizedPath}`;
  }

  return normalizedPath;
}
