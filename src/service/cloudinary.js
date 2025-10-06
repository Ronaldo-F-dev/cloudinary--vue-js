
/**
 * Configuration Cloudinary
 * ⚠️ REMPLACER LES VALEURS PAR LES VOTRE
 */
const CLOUDINARY_CONFIG = {
    cloudName: 'dwhoogf23',      // Ex: 'dxyz123abc'
    uploadPreset: 'api-yowl'  // Ex: 'ml_default'
}

/**
 * Upload une image vers Cloudinary
 * @param {File} file - Le fichier image à uploader
 * @returns {Promise<Object>} - Les données de la réponse Cloudinary
 */
export async function uploadImage(file) {
    if (!file) {
        throw new Error('Aucun fichier fourni')
    }

    // Validation du type de fichier
    if (!file.type.startsWith('image/')) {
        throw new Error('Le fichier doit être une image')
    }

    // Création du FormData
    const formData = new FormData()
    formData.append('file', file)
    formData.append('upload_preset', CLOUDINARY_CONFIG.uploadPreset)

    try {
        const response = await fetch(
            `https://api.cloudinary.com/v1_1/${CLOUDINARY_CONFIG.cloudName}/image/upload`,
            {
                method: 'POST',
                body: formData
            }
        )

        if (!response.ok) {
            const errorData = await response.json()
            throw new Error(errorData.error?.message || 'Erreur lors de l\'upload')
        }

        const data = await response.json()

        return {
            success: true,
            url: data.secure_url,           // URL sécurisée (https)
            publicId: data.public_id,       // ID public Cloudinary
            width: data.width,              // Largeur de l'image
            height: data.height,            // Hauteur de l'image
            format: data.format,            // Format (jpg, png, etc.)
            size: data.bytes,               // Taille en octets
            originalData: data              // Données complètes de Cloudinary
        }
    } catch (error) {
        return {
            success: false,
            error: error.message || 'Une erreur est survenue lors de l\'upload'
        }
    }
}

/**
 * Upload multiple images vers Cloudinary
 * @param {FileList|Array<File>} files - Liste des fichiers à uploader
 * @returns {Promise<Array<Object>>} - Tableau des résultats d'upload
 */
export async function uploadMultipleImages(files) {
    const uploadPromises = Array.from(files).map(file => uploadImage(file))
    return await Promise.all(uploadPromises)
}

/**
 * Configure le service Cloudinary avec de nouveaux paramètres
 * @param {Object} config - Nouvelle configuration
 */
export function configureCloudinary(config) {
    if (config.cloudName) {
        CLOUDINARY_CONFIG.cloudName = config.cloudName
    }
    if (config.uploadPreset) {
        CLOUDINARY_CONFIG.uploadPreset = config.uploadPreset
    }
}

/**
 * Obtient la configuration actuelle
 * @returns {Object} - Configuration actuelle
 */
export function getConfig() {
    return { ...CLOUDINARY_CONFIG }
}

// Export par défaut pour faciliter l'import
export default {
    uploadImage,
    uploadMultipleImages,
    configureCloudinary,
    getConfig
}