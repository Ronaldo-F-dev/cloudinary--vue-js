<template>
  <div class="image-upload">
    <h2>Upload d'image</h2>

    <!-- Zone de sélection -->
    <div class="upload-zone">
      <input
          type="file"
          @change="onFileSelect"
          accept="image/*"
          ref="fileInput"
          id="fileInput"
          class="file-input"
      />
      <label for="fileInput" class="file-label">
        <span class="icon">📁</span>
        <span>{{ selectedFile ? selectedFile.name : 'Choisir une image' }}</span>
      </label>
    </div>

    <!-- Prévisualisation -->
    <div v-if="preview" class="preview-section">
      <h3>Aperçu</h3>
      <img :src="preview" alt="Preview" class="preview-image" />
      <p class="file-info">{{ formatFileSize(selectedFile?.size) }}</p>
    </div>

    <!-- Bouton d'upload -->
    <button
        v-if="selectedFile && !uploadResult"
        @click="handleUpload"
        :disabled="isUploading"
        class="upload-button"
    >
      <span v-if="isUploading">⏳ Upload en cours...</span>
      <span v-else>☁️ Uploader sur Cloudinary</span>
    </button>

    <!-- Résultat de l'upload -->
    <div v-if="uploadResult" class="result-section">
      <h3>✅ Image uploadée avec succès !</h3>

      <!-- URL publique -->
      <div class="url-container">
        <label>Lien public :</label>
        <div class="url-box">
          <input
              type="text"
              :value="uploadResult.url"
              readonly
              ref="urlInput"
              class="url-input"
          />
          <button @click="copyToClipboard" class="copy-button">
            {{ copied ? '✓ Copié' : '📋' }}
          </button>
        </div>
      </div>

      <!-- Informations -->
      <div class="info-grid">
        <div class="info-item">
          <span class="info-label">Dimensions:</span>
          <span class="info-value">{{ uploadResult.width }} × {{ uploadResult.height }}px</span>
        </div>
        <div class="info-item">
          <span class="info-label">Format:</span>
          <span class="info-value">{{ uploadResult.format.toUpperCase() }}</span>
        </div>
        <div class="info-item">
          <span class="info-label">Taille:</span>
          <span class="info-value">{{ formatFileSize(uploadResult.size) }}</span>
        </div>
        <div class="info-item">
          <span class="info-label">Public ID:</span>
          <span class="info-value">{{ uploadResult.publicId }}</span>
        </div>
      </div>

      <!-- Image uploadée -->
      <div class="uploaded-image-container">
        <img :src="uploadResult.url" alt="Uploaded" class="uploaded-image" />
      </div>

      <!-- Bouton pour recommencer -->
      <button @click="reset" class="reset-button">
        🔄 Uploader une autre image
      </button>
    </div>

    <!-- Message d'erreur -->
    <div v-if="error" class="error-message">
      <span class="error-icon">❌</span>
      <span>{{ error }}</span>
    </div>
  </div>
</template>

<script>
import { uploadImage } from '../service/cloudinary.js'

export default {
  name: 'ImageUpload',
  data() {
    return {
      selectedFile: null,
      preview: null,
      isUploading: false,
      uploadResult: null,
      error: null,
      copied: false
    }
  },
  methods: {
    onFileSelect(event) {
      const file = event.target.files[0]

      if (!file) return

      // Validation du type
      if (!file.type.startsWith('image/')) {
        this.error = 'Veuillez sélectionner une image valide'
        return
      }

      this.selectedFile = file
      this.error = null
      this.uploadResult = null

      // Créer l'aperçu
      this.createPreview(file)
    },

    createPreview(file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        this.preview = e.target.result
      }
      reader.readAsDataURL(file)
    },

    async handleUpload() {
      if (!this.selectedFile) {
        this.error = 'Aucune image sélectionnée'
        return
      }

      this.isUploading = true
      this.error = null

      try {
        const result = await uploadImage(this.selectedFile)

        if (result.success) {
          this.uploadResult = result
          this.preview = null
        } else {
          this.error = result.error || 'Erreur lors de l\'upload'
        }
      } catch (err) {
        this.error = 'Une erreur inattendue est survenue'
        console.error('Erreur upload:', err)
      } finally {
        this.isUploading = false
      }
    },

    copyToClipboard() {
      const input = this.$refs.urlInput
      input.select()
      input.setSelectionRange(0, 99999) // Pour mobile

      try {
        document.execCommand('copy')
        this.copied = true
        setTimeout(() => {
          this.copied = false
        }, 2000)
      } catch (err) {
        console.error('Erreur lors de la copie:', err)
      }
    },

    formatFileSize(bytes) {
      if (!bytes) return '0 B'
      const k = 1024
      const sizes = ['B', 'KB', 'MB', 'GB']
      const i = Math.floor(Math.log(bytes) / Math.log(k))
      return (bytes / Math.pow(k, i)).toFixed(2) + ' ' + sizes[i]
    },

    reset() {
      this.selectedFile = null
      this.preview = null
      this.uploadResult = null
      this.error = null
      this.copied = false
      this.$refs.fileInput.value = ''
    }
  }
}
</script>

<style scoped>
.image-upload {
  max-width: 700px;
  margin: 0 auto;
  padding: 30px;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
}

h2 {
  text-align: center;
  color: #2c3e50;
  margin-bottom: 30px;
  font-size: 28px;
}

h3 {
  color: #2c3e50;
  margin-bottom: 15px;
  font-size: 18px;
}

/* Zone d'upload */
.upload-zone {
  margin-bottom: 25px;
}

.file-input {
  display: none;
}

.file-label {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 16px;
  font-weight: 500;
}

.file-label:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(102, 126, 234, 0.4);
}

.icon {
  font-size: 24px;
}

/* Prévisualisation */
.preview-section {
  background: #f8f9fa;
  padding: 20px;
  border-radius: 12px;
  margin-bottom: 20px;
  text-align: center;
}

.preview-image {
  max-width: 100%;
  max-height: 400px;
  border-radius: 8px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  margin-bottom: 10px;
}

.file-info {
  color: #6c757d;
  font-size: 14px;
  margin: 10px 0 0 0;
}

/* Bouton d'upload */
.upload-button {
  width: 100%;
  padding: 15px;
  background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%);
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-bottom: 20px;
}

.upload-button:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(17, 153, 142, 0.4);
}

.upload-button:disabled {
  background: #95a5a6;
  cursor: not-allowed;
  transform: none;
}

/* Résultat */
.result-section {
  background: linear-gradient(135deg, #d4edda 0%, #c3e6cb 100%);
  padding: 25px;
  border-radius: 12px;
  border: 2px solid #28a745;
}

.result-section h3 {
  color: #155724;
  margin-top: 0;
}

/* URL Container */
.url-container {
  margin: 20px 0;
}

.url-container label {
  display: block;
  color: #155724;
  font-weight: 600;
  margin-bottom: 8px;
}

.url-box {
  display: flex;
  gap: 10px;
}

.url-input {
  flex: 1;
  padding: 12px;
  border: 2px solid #28a745;
  border-radius: 8px;
  font-size: 14px;
  background: white;
  font-family: 'Courier New', monospace;
}

.copy-button {
  padding: 12px 20px;
  background: #28a745;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 18px;
  transition: all 0.3s ease;
}

.copy-button:hover {
  background: #218838;
  transform: scale(1.05);
}

/* Grille d'informations */
.info-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 15px;
  margin: 20px 0;
}

.info-item {
  background: white;
  padding: 12px;
  border-radius: 8px;
  border: 1px solid #28a745;
}

.info-label {
  display: block;
  font-size: 12px;
  color: #6c757d;
  text-transform: uppercase;
  font-weight: 600;
  margin-bottom: 5px;
}

.info-value {
  display: block;
  font-size: 14px;
  color: #155724;
  font-weight: 500;
}

/* Image uploadée */
.uploaded-image-container {
  margin: 20px 0;
  text-align: center;
}

.uploaded-image {
  max-width: 100%;
  max-height: 400px;
  border-radius: 8px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.15);
}

/* Bouton reset */
.reset-button {
  width: 100%;
  padding: 12px;
  background: #6c757d;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.reset-button:hover {
  background: #5a6268;
  transform: translateY(-1px);
}

/* Message d'erreur */
.error-message {
  background: linear-gradient(135deg, #f8d7da 0%, #f5c6cb 100%);
  color: #721c24;
  padding: 15px 20px;
  border-radius: 12px;
  border: 2px solid #f5c6cb;
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 20px;
}

.error-icon {
  font-size: 20px;
}

/* Responsive */
@media (max-width: 600px) {
  .image-upload {
    padding: 20px;
  }

  .info-grid {
    grid-template-columns: 1fr;
  }

  .file-label {
    font-size: 14px;
    padding: 15px;
  }
}
</style>