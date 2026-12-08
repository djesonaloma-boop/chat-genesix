// backend/admin-config.js - CONFIG ADMIN GENESIX
export const ADMIN_CONFIG = {
  ownerName: "Jason Aloma",
  ownerEmail: "jasonaloma@gmail.com",
  // Mets ici les emails qui ont droit à admin.html
  admins: [
    "jasonaloma@gmail.com",
    "admin@genesix.com"
  ],
  // Rôles
  roles: {
    owner: "owner",
    admin: "admin",
    user: "user"
  },
  // Ce que l'admin peut faire
  permissions: {
    canDeleteUser: true,
    canBanUser: true,
    canViewAllUsers: true,
    canViewStats: true,
    canDeleteStory: true
  },
  stats: {
    collectionUsers: "users",
    collectionStories: "stories",
    collectionMessages: "messages"
  }
};

export function isAdmin(email){
  if(!email) return false;
  return ADMIN_CONFIG.admins.includes(email.toLowerCase().trim());
}
