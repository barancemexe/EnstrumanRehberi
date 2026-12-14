// Tablolar arasındaki ilişkiler (foreign key'ler) burada tanımlanır.
// hasMany   -> "bir ... birçok ...'a sahiptir" (1-N)
// belongsTo -> karşı taraf, foreign key bu tabloya eklenir
// belongsToMany -> çoka-çok (N-N), ara tablo üzerinden
//
// onDelete:
//   RESTRICT -> bağlı kayıt varsa silmeye izin verme (örn. içinde ürün olan kategori silinemez)
//   CASCADE  -> ana kayıt silinince bağlı kayıtları da sil (örn. ürün silinince özellikleri de silinir)
//   SET NULL -> ana kayıt silinince bağlı kayıttaki foreign key NULL olur
const Role = require("./role");
const User = require("./user");
const Category = require("./category");
const Brand = require("./brand");
const Product = require("./product");
const ProductSpec = require("./productSpec");
const ProductImage = require("./productImage");
const News = require("./news");
const GalleryAlbum = require("./galleryAlbum");
const GalleryImage = require("./galleryImage");
const Comment = require("./comment");
const Favorite = require("./favorite");
const Visitor = require("./visitor");

// Rol 1 - N Kullanıcı
Role.hasMany(User, { foreignKey: { name: "roleId", allowNull: false }, onDelete: "RESTRICT", onUpdate: "RESTRICT" });
User.belongsTo(Role, { foreignKey: { name: "roleId", allowNull: false } });

// Kategori hiyerarşisi (kendi kendine ilişki): "Telli Çalgılar" -> "Elektro Gitar", "Bas Gitar" ...
// Ana gruplarda parentId NULL, alt kategorilerde ana grubun id'si vardır.
Category.hasMany(Category, { as: "children", foreignKey: { name: "parentId", allowNull: true }, onDelete: "RESTRICT" });
Category.belongsTo(Category, { as: "parent", foreignKey: { name: "parentId", allowNull: true } });

// Kategori 1 - N Ürün
Category.hasMany(Product, { foreignKey: { name: "categoryId", allowNull: false }, onDelete: "RESTRICT", onUpdate: "RESTRICT" });
Product.belongsTo(Category, { foreignKey: { name: "categoryId", allowNull: false } });

// Marka 1 - N Ürün
Brand.hasMany(Product, { foreignKey: { name: "brandId", allowNull: false }, onDelete: "RESTRICT", onUpdate: "RESTRICT" });
Product.belongsTo(Brand, { foreignKey: { name: "brandId", allowNull: false } });

// Ürün 1 - N Özellik
Product.hasMany(ProductSpec, { as: "specs", foreignKey: { name: "productId", allowNull: false }, onDelete: "CASCADE" });
ProductSpec.belongsTo(Product, { foreignKey: { name: "productId", allowNull: false } });

// Ürün 1 - N Görsel
Product.hasMany(ProductImage, { as: "images", foreignKey: { name: "productId", allowNull: false }, onDelete: "CASCADE" });
ProductImage.belongsTo(Product, { foreignKey: { name: "productId", allowNull: false } });

// Kullanıcı 1 - N Haber (yazar). Kullanıcı silinirse haber kalır, yazar alanı boşalır.
User.hasMany(News, { foreignKey: { name: "userId", allowNull: true }, onDelete: "SET NULL" });
News.belongsTo(User, { foreignKey: { name: "userId", allowNull: true } });

// Albüm 1 - N Galeri görseli
GalleryAlbum.hasMany(GalleryImage, { as: "images", foreignKey: { name: "albumId", allowNull: false }, onDelete: "CASCADE" });
GalleryImage.belongsTo(GalleryAlbum, { as: "album", foreignKey: { name: "albumId", allowNull: false } });

// Ürün 1 - N Yorum, Kullanıcı 1 - N Yorum
Product.hasMany(Comment, { foreignKey: { name: "productId", allowNull: false }, onDelete: "CASCADE" });
Comment.belongsTo(Product, { foreignKey: { name: "productId", allowNull: false } });
User.hasMany(Comment, { foreignKey: { name: "userId", allowNull: false }, onDelete: "CASCADE" });
Comment.belongsTo(User, { foreignKey: { name: "userId", allowNull: false } });

// Kullanıcı N - N Ürün (Favoriler)
User.belongsToMany(Product, { through: Favorite, as: "favoriteProducts", foreignKey: "userId", otherKey: "productId" });
Product.belongsToMany(User, { through: Favorite, as: "favoritedBy", foreignKey: "productId", otherKey: "userId" });

module.exports = {
    Role, User, Category, Brand, Product, ProductSpec, ProductImage,
    News, GalleryAlbum, GalleryImage, Comment, Favorite, Visitor
};
