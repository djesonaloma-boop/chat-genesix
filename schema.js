export const schema = {
  "users/{uid}": ["nom", "bio", "creeLe"],
  "chats/{uidA_uidB}": ["membres"],
  "chats/{id}/messages/{id}": ["texte", "auteur", "creeLe"],
  "stories/{id}": ["texte", "nom", "auteur", "creeLe"]
};
