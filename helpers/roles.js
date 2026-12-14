// Rol adları tek bir yerde tanımlanır, kodun her yerinde buradan kullanılır.
const ROLES = {
    ADMIN: "Admin",
    EDITOR: "Editör",
    MEMBER: "Üye"
};

// Yönetim paneline girebilen roller
ROLES.PANEL = [ROLES.ADMIN, ROLES.EDITOR];

module.exports = ROLES;
