/**
 * Retorna a categoria MIME principal (ex.: "image" de "image/png").
 * @param {string} mimeType
 * @returns {string | null}
 */
export function getPrimaryMimeCategory(mimeType) {
    if (!mimeType || typeof mimeType !== 'string') {
        return null;
    }
    const primary = mimeType.split('/')[0];
    return primary || null;
}
