# GENESIX - Par Jason Aloma, Kinshasa 🇨🇩

## Firebase - 1 seule connexion pour TOUS les projets
- Clé dans `backend/api-config.js` - NE PAS mettre dans HTML
- Connexion dans `backend/firebase.js`
- Tous les projets importent `backend/firebase.js`

## Admin
- Config dans `backend/admin-config.js`
- Page `admin.html` - Seuls les emails dans `admins` ont accès
- Pour ajouter un admin : ajoute son email dans `ADMIN_CONFIG.admins`

## Lancer
npm install
npm start

## Pages
index, login, register, discussions, conversation, story, appel, profil, parametres, admin
