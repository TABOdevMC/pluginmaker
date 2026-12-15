# Entités & conversions — EntityTools

Extension PluginMaker : identifiant `entitytools`, préfixe `et_`.

## Contenu
- `extension.js` : déclaration des blocs Blockly et helper Java Bukkit/Paper.
- `README.md` : documentation.

## Blocs
Conversions Player/Entity, Item/Block, Entity/Item/Block/String ; nom et flags des entités ; santé, attributs et effets des entités vivantes ; inventaires et équipements.

## Limites
- Santé, attributs, effets et équipement nécessitent une `LivingEntity`.
- Inventaires réservés aux entités `InventoryHolder`.
- Item vers Block retourne le matériau correspondant, sans métadonnées/NBT.
- Block vers Item retourne un ItemStack du matériau, sans calcul des drops.
- Les blocs Skript ne sont pas implémentés.
- Le helper Java cible Bukkit/Paper ; la compilation doit être vérifiée avec la version API du serveur.
