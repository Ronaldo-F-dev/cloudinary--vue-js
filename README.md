# 📸 Cloudinary Image Uploader - Vue.js

Une application Vue.js simple et élégante pour uploader des images vers Cloudinary et obtenir instantanément un lien public.

![Vue.js](https://img.shields.io/badge/Vue.js-3.x-42b883?style=flat-square&logo=vue.js)
![Cloudinary](https://img.shields.io/badge/Cloudinary-API-3448c5?style=flat-square&logo=cloudinary)
![License](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)

## ✨ Fonctionnalités

- 🖼️ **Prévisualisation** de l'image avant upload
- ☁️ **Upload direct** vers Cloudinary
- 🔗 **Lien public** généré automatiquement
- 📋 **Copie en un clic** du lien
- 📊 **Informations détaillées** (dimensions, format, taille, public ID)
- 🎨 **Interface moderne** et responsive
- ⚡ **Architecture modulaire** avec service séparé
- ❌ **Gestion d'erreurs** complète

## 📋 Prérequis

Avant de commencer, assurez-vous d'avoir installé :

- [Node.js](https://nodejs.org/) (version 16 ou supérieure)
- [npm](https://www.npmjs.com/) ou [yarn](https://yarnpkg.com/)
- Un compte [Cloudinary](https://cloudinary.com/) (gratuit)

## 🚀 Installation

### 1. Cloner ou créer le projet

```bash
# Si tu pars de zéro
npm create vue@latest mon-projet-upload
cd mon-projet-upload
npm install

# Ou clone un projet existant
git clone <ton-repo>
cd <ton-projet>
npm install
```

### 2. Structure des fichiers

Crée la structure suivante dans ton projet :

```
mon-projet-upload/
├── src/
│   ├── service/cloudinary.js          # Service d'upload
│   ├── App.vue                # Composant principal
│   ├── main.js
│   └── assets/
├── public/
├── package.json
└── README.md
```

### 3. Copier les fichiers

**`src/service/cloudinary.js`** - Service d'upload Cloudinary

```javascript
// Copie le code du service cloudinary.js ici
```

**`src/App.vue`** - Composant d'upload

```vue
<!-- Copie le code du composant ImageUpload.vue ici -->
```

## ⚙️ Configuration Cloudinary

### Étape 1 : Créer un compte Cloudinary

1. Va sur [cloudinary.com](https://cloudinary.com)
2. Clique sur **Sign Up** (gratuit)
3. Remplis le formulaire d'inscription
4. Vérifie ton email

### Étape 2 : Obtenir tes identifiants

1. Connecte-toi à ton [Dashboard Cloudinary](https://console.cloudinary.com)
2. Note ton **Cloud Name** (en haut de la page)
    - Exemple : `dxyz123abc`

### Étape 3 : Créer un Upload Preset (IMPORTANT !)

> ⚠️ **Cette étape est obligatoire pour que l'upload fonctionne**

1. Dans ton dashboard, clique sur l'icône **⚙️ Settings** (en haut à droite)
2. Va dans l'onglet **Upload** (dans le menu de gauche)
3. Scroll jusqu'à la section **Upload presets**
4. Clique sur **Add upload preset**
5. **Change le "Signing Mode"** :
    - ⚠️ Passe de **"Signed"** à **"Unsigned"**
    - C'est crucial pour permettre l'upload depuis le navigateur !
6. Donne un nom à ton preset (exemple : `vue_upload`)
7. (Optionnel) Configure les transformations :
    - Limite de taille
    - Format autorisé
    - Dossier de destination
8. Clique sur **Save**
9. **Note le nom de ton preset**

### Étape 4 : Configurer ton application

Ouvre `src/service/cloudinary.js` et remplace les valeurs :

```javascript
const CLOUDINARY_CONFIG = {
  cloudName: 'TON_CLOUD_NAME',      // Remplace par ton Cloud Name
  uploadPreset: 'TON_UPLOAD_PRESET'  // Remplace par le nom de ton preset
}
```

**Exemple :**

```javascript
const CLOUDINARY_CONFIG = {
  cloudName: 'dxyz123abc',
  uploadPreset: 'vue_upload'
}
```

## 🎯 Utilisation

### Démarrer le projet

```bash
npm run dev
```

L'application sera accessible sur `http://localhost:5173`

### Uploader une image

1. Clique sur **"Choisir une image"**
2. Sélectionne une image depuis ton ordinateur
3. Vérifie la prévisualisation
4. Clique sur **"Uploader sur Cloudinary"**
5. Une fois l'upload terminé :
    - Le lien public s'affiche
    - Clique sur 📋 pour copier le lien
    - L'image uploadée est visible en bas

### Uploader une autre image

Clique simplement sur **"🔄 Uploader une autre image"**

## 📁 Structure du code

### `cloudinary.js` - Service d'upload

Le service expose plusieurs fonctions :

```javascript
// Upload une seule image
import { uploadImage } from './cloudinary.js'
const result = await uploadImage(file)

// Upload plusieurs images
import { uploadMultipleImages } from './cloudinary.js'
const results = await uploadMultipleImages(filesArray)

// Configurer dynamiquement
import { configureCloudinary } from './cloudinary.js'
configureCloudinary({
  cloudName: 'nouveau_cloud',
  uploadPreset: 'nouveau_preset'
})
```

### Format de la réponse

Quand l'upload réussit, tu reçois un objet avec :

```javascript
{
  success: true,
  url: "https://res.cloudinary.com/...",  // Lien public HTTPS
  publicId: "image_id",                    // ID Cloudinary
  width: 1920,                             // Largeur en pixels
  height: 1080,                            // Hauteur en pixels
  format: "jpg",                           // Format de l'image
  size: 245678,                            // Taille en octets
  originalData: {...}                      // Données complètes de Cloudinary
}
```

En cas d'erreur :

```javascript
{
  success: false,
  error: "Message d'erreur"
}
```

## 🎨 Personnalisation

### Changer les couleurs

Dans `App.vue`, modifie les gradients dans la section `<style>` :

```css
/* Bouton de sélection */
.file-label {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

/* Bouton d'upload */
.upload-button {
  background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%);
}
```

### Limiter les types de fichiers

Dans `App.vue`, change l'attribut `accept` :

```vue
<input 
  type="file" 
  accept="image/png, image/jpeg"  <!-- Seulement PNG et JPEG -->
  ...
/>
```

### Ajouter des transformations Cloudinary

Modifie `cloudinary.js` pour ajouter des transformations :

```javascript
formData.append('transformation', 'w_800,h_600,c_fill')  // Redimensionner
formData.append('folder', 'mon_dossier')                // Dossier spécifique
```

## 🔧 Fonctions avancées

### Utiliser dans un autre composant

```vue
<script>
import { uploadImage } from './cloudinary.js'

export default {
  methods: {
    async handleMyUpload(file) {
      const result = await uploadImage(file)
      if (result.success) {
        console.log('Image uploadée :', result.url)
        // Faire quelque chose avec l'URL
      }
    }
  }
}
</script>
```

### Upload multiple

```javascript
import { uploadMultipleImages } from './cloudinary.js'

async function uploadMany(files) {
  const results = await uploadMultipleImages(files)
  
  results.forEach(result => {
    if (result.success) {
      console.log('URL:', result.url)
    } else {
      console.error('Erreur:', result.error)
    }
  })
}
```

## ❓ Dépannage

### Erreur : "Upload preset must be whitelisted"

**Cause :** Ton upload preset est en mode "Signed" au lieu de "Unsigned"

**Solution :**
1. Va dans Settings → Upload → Upload presets
2. Modifie ton preset
3. Change "Signing Mode" à **"Unsigned"**
4. Sauvegarde

### Erreur : "Invalid cloud name"

**Cause :** Le Cloud Name est incorrect

**Solution :**
1. Vérifie ton Cloud Name dans le dashboard Cloudinary
2. Assure-toi qu'il n'y a pas d'espaces ou de caractères spéciaux
3. Mets à jour `cloudinary.js`

### L'image ne s'affiche pas après upload

**Cause :** CORS ou paramètres de sécurité

**Solution :**
1. Vérifie que l'URL retournée commence par `https://`
2. Vérifie les paramètres CORS dans Cloudinary
3. Ouvre la console du navigateur pour voir les erreurs

### Erreur de validation de fichier

**Cause :** Le fichier n'est pas une image

**Solution :**
- Vérifie que le fichier est bien une image (PNG, JPG, etc.)
- Regarde la console pour plus de détails

## 📚 Ressources

- [Documentation Cloudinary](https://cloudinary.com/documentation)
- [API Upload Cloudinary](https://cloudinary.com/documentation/image_upload_api_reference)
- [Documentation Vue.js](https://vuejs.org/)
- [Transformations d'images](https://cloudinary.com/documentation/image_transformations)

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésite pas à :

1. Fork le projet
2. Créer une branche (`git checkout -b feature/amelioration`)
3. Commit tes changements (`git commit -m 'Ajout d'une fonctionnalité'`)
4. Push vers la branche (`git push origin feature/amelioration`)
5. Ouvrir une Pull Request

## 📝 License

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 👨‍💻 Auteur

Créé avec ❤️ pour simplifier l'upload d'images vers Cloudinary

---

**Note :** N'oublie jamais de garder tes identifiants Cloudinary privés et de ne jamais les commit sur GitHub !

### 🔒 Sécurité

Pour un environnement de production, considère :
- Utiliser des variables d'environnement (`.env`)
- Implémenter une API backend pour signer les uploads
- Limiter les tailles et types de fichiers côté serveur

## 🎉 C'est parti !

Tu es maintenant prêt à uploader des images vers Cloudinary avec Vue.js !

Si tu rencontres des problèmes, vérifie la section **Dépannage** ci-dessus.

Happy coding! 🚀