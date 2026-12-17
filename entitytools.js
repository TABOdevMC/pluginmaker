PF.registerExtension({
  name: 'Entités & conversions',
  desc: 'Conversions Player/Entity/Item/Block/String, propriétés, santé, attributs, effets et inventaires.',
  color: '#8b5cf6',
  prefix: 'et_',
  category: 'Entités avancées',
  place: 'Variables',
  skript: 'non',
  blocks({ mk, dd, f, jv, A }) {
    const E='v:ENTITY:Entity|Player|String', I='v:ITEM:Item|String', B='v:BLOCK:Block|String';
    const S='v:TEXT:String', N='v:VALUE:Number', Q='v:BOOL:Boolean';
    const slot=dd('SLOT',[['main','HAND'],['main gauche','OFF_HAND'],['casque','HEAD'],['plastron','CHEST'],['jambes','LEGS'],['pieds','FEET']]);
    const flag=dd('FLAG',[['invulnérable','INVULNERABLE'],['silencieuse','SILENT'],['brillante','GLOWING'],['avec gravité','GRAVITY']]);
    const expr=(method,type='ENTITY')=>b=>[`HEntityTools.${method}(${jv(b,type,'Any')})`,A];
    mk('et_player_entity',{out:'Entity',lines:[['joueur %1 comme entité',['v:PLAYER:Player|String']]],j:expr('asEntity','PLAYER')});
    mk('et_entity_player',{out:'Player',lines:[['entité %1 comme joueur',[E]]],j:expr('asPlayer')});
    mk('et_item_blockdata',{out:'String',lines:[['type de bloc correspondant à l’objet %1',[I]]],j:expr('itemToBlock','ITEM')});
    mk('et_block_item',{out:'Item',lines:[['objet correspondant au bloc %1',[B]]],j:expr('blockToItem','BLOCK')});
    mk('et_string_entity',{out:'Entity',lines:[['entité depuis le texte %1',[S]]],j:b=>[`HEntityTools.entityFromString(${jv(b,'TEXT','String')})`,A]});
    mk('et_string_player',{out:'Player',lines:[['joueur depuis le texte %1',[S]]],j:b=>[`HEntityTools.playerFromString(${jv(b,'TEXT','String')})`,A]});
    mk('et_string_item',{out:'Item',lines:[['objet depuis le texte %1',[S]]],j:b=>[`HEntityTools.itemFromString(${jv(b,'TEXT','String')})`,A]});
    mk('et_string_block',{out:'Block',lines:[['bloc depuis le texte %1',[S]]],j:b=>[`HEntityTools.blockFromString(${jv(b,'TEXT','String')})`,A]});
    mk('et_entity_string',{out:'String',lines:[['UUID de l’entité %1 en texte',[E]]],j:b=>[`HEntityTools.entityToString(${jv(b,'ENTITY','Any')})`,A]});
    mk('et_item_string',{out:'String',lines:[['identifiant de l’objet %1 en texte',[I]]],j:b=>[`HEntityTools.itemToString(${jv(b,'ITEM','Any')})`,A]});
    mk('et_block_string',{out:'String',lines:[['coordonnées du bloc %1 en texte',[B]]],j:b=>[`HEntityTools.blockToString(${jv(b,'BLOCK','Any')})`,A]});
    // Positions : les blocs joueur correspondants existent déjà dans Monde/Joueur.
    mk('et_entity_location',{out:'Location',tip:'Pour les joueurs, utilisez le bloc natif « position de joueur » (mc_loc_of).',lines:[['position de l’entité (hors joueur) %1',[ 'v:ENTITY:Entity' ]]],j:b=>[`HEntityTools.entityLocation(${jv(b,'ENTITY','Any')})`,A]});
    mk('et_entity_teleport',{tip:'Téléporte une entité non-joueur. Pour un joueur, utilisez le bloc natif « téléporter joueur à ».',lines:[['téléporter l’entité (hors joueur) %1 à la position %2',['v:ENTITY:Entity','v:LOCATION:Location']]],j:b=>`HEntityTools.teleportEntity(${jv(b,'ENTITY','Any')},${jv(b,'LOCATION','Location')});\\n`});
    mk('et_drop_item_at',{lines:[['faire apparaître l’objet %1 à la position %2',[I,'v:LOCATION:Location']]],j:b=>`HEntityTools.dropItemAt(${jv(b,'ITEM','Any')},${jv(b,'LOCATION','Location')});\\n`});
    mk('et_entity_name',{out:'String',lines:[['nom personnalisé de l’entité %1',[E]]],j:expr('customName')});
    mk('et_entity_set_name',{lines:[['définir le nom personnalisé de %1 à %2',[E,S]]],j:b=>`HEntityTools.setCustomName(${jv(b,'ENTITY','Any')},${jv(b,'TEXT','String')});\n`});
    mk('et_entity_flag',{out:'Boolean',lines:[['l’entité %1 est %2',[E,flag]]],j:b=>[`HEntityTools.flag(${jv(b,'ENTITY','Any')},${JSON.stringify(f(b,'FLAG'))})`,A]});
    mk('et_entity_set_flag',{lines:[['définir %2 de l’entité %1 à %3',[E,flag,Q]]],j:b=>`HEntityTools.setFlag(${jv(b,'ENTITY','Any')},${JSON.stringify(f(b,'FLAG'))},${jv(b,'BOOL','Boolean')});\n`});
    mk('et_entity_remove',{lines:[['supprimer l’entité %1',[E]]],j:b=>`HEntityTools.remove(${jv(b,'ENTITY','Any')});\n`});
    mk('et_health',{out:'Number',lines:[['santé actuelle de l’entité vivante %1',[E]]],j:expr('health')});
    mk('et_set_health',{lines:[['définir la santé de %1 à %2',[E,N]]],j:b=>`HEntityTools.setHealth(${jv(b,'ENTITY','Any')},${jv(b,'VALUE','Number')});\n`});
    mk('et_attribute',{out:'Number',lines:[['attribut %2 de %1',[E,S]]],j:b=>[`HEntityTools.attribute(${jv(b,'ENTITY','Any')},${jv(b,'TEXT','String')})`,A]});
    mk('et_set_attribute',{lines:[['définir l’attribut %2 de %1 à %3',[E,S,N]]],j:b=>`HEntityTools.setAttribute(${jv(b,'ENTITY','Any')},${jv(b,'TEXT','String')},${jv(b,'VALUE','Number')});\n`});
    mk('et_add_effect',{lines:[['ajouter l’effet %2 à %1 pendant %3 ticks niveau %4',[E,S,N,N]]],j:b=>`HEntityTools.addEffect(${jv(b,'ENTITY','Any')},${jv(b,'TEXT','String')},${jv(b,'VALUE','Number')},${jv(b,'LEVEL','Number')});\n`});
    mk('et_remove_effect',{lines:[['retirer l’effet %2 de %1',[E,S]]],j:b=>`HEntityTools.removeEffect(${jv(b,'ENTITY','Any')},${jv(b,'TEXT','String')});\n`});
    mk('et_clear_effects',{lines:[['retirer tous les effets de %1',[E]]],j:b=>`HEntityTools.clearEffects(${jv(b,'ENTITY','Any')});\n`});
    mk('et_has_effect',{out:'Boolean',lines:[['%1 possède l’effet %2',[E,S]]],j:b=>[`HEntityTools.hasEffect(${jv(b,'ENTITY','Any')},${jv(b,'TEXT','String')})`,A]});
    mk('et_inventory_size',{out:'Number',lines:[['nombre de cases d’inventaire de %1',[E]]],j:expr('inventorySize')});
    mk('et_inventory_get',{out:'Item',lines:[['objet dans la case %2 de l’inventaire de %1',[E,N]]],j:b=>[`HEntityTools.inventoryGet(${jv(b,'ENTITY','Any')},${jv(b,'VALUE','Number')})`,A]});
    mk('et_inventory_set',{lines:[['mettre l’objet %3 dans la case %2 de l’inventaire de %1',[E,N,I]]],j:b=>`HEntityTools.inventorySet(${jv(b,'ENTITY','Any')},${jv(b,'VALUE','Number')},${jv(b,'ITEM','Any')});\n`});
    mk('et_inventory_add',{lines:[['ajouter l’objet %2 à l’inventaire de %1',[E,I]]],j:b=>`HEntityTools.inventoryAdd(${jv(b,'ENTITY','Any')},${jv(b,'ITEM','Any')});\n`});
    mk('et_inventory_clear',{lines:[['vider l’inventaire de %1',[E]]],j:b=>`HEntityTools.inventoryClear(${jv(b,'ENTITY','Any')});\n`});
    mk('et_equipment_get',{out:'Item',lines:[['équipement %2 de %1',[E,slot]]],j:b=>[`HEntityTools.equipmentGet(${jv(b,'ENTITY','Any')},${JSON.stringify(f(b,'SLOT'))})`,A]});
    mk('et_equipment_set',{lines:[['équiper %1 avec l’objet %3 sur %2',[E,slot,I]]],j:b=>`HEntityTools.equipmentSet(${jv(b,'ENTITY','Any')},${JSON.stringify(f(b,'SLOT'))},${jv(b,'ITEM','Any')});\n`});
  },
  toolbox({ b, lbl, cat, T, Nm, LOC }) {
    return [
      cat('Conversions', '#8b5cf6', [
        b('et_player_entity'), b('et_entity_player'),
        b('et_item_blockdata'), b('et_block_item'),
        b('et_string_entity', { TEXT: T('UUID') }),
        b('et_string_player', { TEXT: T('pseudo') }),
        b('et_string_item', { TEXT: T('DIAMOND') }),
        b('et_string_block', { TEXT: T('world;100;64;-20') }),
        b('et_entity_string'), b('et_item_string'), b('et_block_string')
      ]),
      cat('Positions', '#8b5cf6', [
        b('et_entity_location'),
        b('et_entity_teleport', { LOCATION: LOC }),
        b('et_drop_item_at', { ITEM: T('DIAMOND'), LOCATION: LOC })
      ]),
      cat('Entités avancées', '#8b5cf6', [
        lbl('Entités'),
        b('et_entity_name'), b('et_entity_set_name'), b('et_entity_flag'),
        b('et_entity_set_flag'), b('et_entity_remove'),
        lbl('Santé, attributs et effets'),
        b('et_health'), b('et_set_health', { VALUE: Nm(20) }),
        b('et_attribute', { TEXT: T('MAX_HEALTH') }),
        b('et_set_attribute', { TEXT: T('MAX_HEALTH'), VALUE: Nm(40) }),
        b('et_add_effect', { TEXT: T('SPEED'), VALUE: Nm(200), LEVEL: Nm(1) }),
        b('et_remove_effect', { TEXT: T('SPEED') }), b('et_clear_effects'),
        b('et_has_effect', { TEXT: T('SPEED') }),
        lbl('Inventaires et équipement'),
        b('et_inventory_size'), b('et_inventory_get', { VALUE: Nm(0) }),
        b('et_inventory_set', { VALUE: Nm(0), ITEM: T('DIAMOND') }),
        b('et_inventory_add', { ITEM: T('DIAMOND') }), b('et_inventory_clear'),
        b('et_equipment_get'), b('et_equipment_set', { ITEM: T('DIAMOND_HELMET') })
      ])
    ];
  },

  java: {
    HEntityTools: `package __PKG__;
import org.bukkit.*;import org.bukkit.attribute.*;import org.bukkit.block.Block;import org.bukkit.entity.*;import org.bukkit.inventory.*;import org.bukkit.potion.*;import java.util.*;
public final class HEntityTools {
 private HEntityTools(){}
 public static Entity asEntity(Object o){return H.entity(o);} public static Player asPlayer(Object o){return H.player(o);}
 public static String itemToBlock(Object o){Material m=H.item(o).getType();return m.isBlock()?m.getKey().toString():"";}
 public static ItemStack blockToItem(Object o){Material m=o instanceof Block b?b.getType():H.material(o);return m.isItem()?new ItemStack(m):new ItemStack(Material.AIR);}
 public static Entity entityFromString(String s){return H.entity(s);} public static Player playerFromString(String s){return H.player(s);} public static ItemStack itemFromString(String s){return H.item(s);}
 public static Block blockFromString(String s){if(s==null)return null;String[] p=s.trim().split("[;, ]+");if(p.length!=4)return null;try{World w=Bukkit.getWorld(p[0]);return w==null?null:w.getBlockAt(Integer.parseInt(p[1]),Integer.parseInt(p[2]),Integer.parseInt(p[3]));}catch(Exception e){return null;}}
 public static String entityToString(Object o){Entity e=H.entity(o);return e==null?"":e.getUniqueId().toString();}
 public static String itemToString(Object o){ItemStack i=H.item(o);return i.getType().isAir()?"":i.getType().getKey().toString();}
 public static String blockToString(Object o){if(!(o instanceof Block b))return "";return b.getWorld().getName()+";"+b.getX()+";"+b.getY()+";"+b.getZ();}
 // Les joueurs ont déjà leurs blocs natifs de position et téléportation.
 public static Location entityLocation(Object o){Entity e=H.entity(o);return e==null||e instanceof Player?null:e.getLocation().clone();}
 public static void teleportEntity(Object o,Object destination){Entity e=H.entity(o);Location l=H.loc(destination);if(e!=null&&!(e instanceof Player)&&l!=null&&l.getWorld()!=null)e.teleport(l);}
 public static void dropItemAt(Object item,Object destination){Location l=H.loc(destination);ItemStack stack=H.item(item);if(l!=null&&l.getWorld()!=null&&stack!=null&&!stack.getType().isAir())l.getWorld().dropItemNaturally(l,stack.clone());}
 public static String customName(Object o){Entity e=H.entity(o);return e==null||e.getCustomName()==null?"":e.getCustomName();}
 public static void setCustomName(Object o,String n){Entity e=H.entity(o);if(e!=null)e.setCustomName(n==null||n.isBlank()?null:n);}
 public static boolean flag(Object o,String f){Entity e=H.entity(o);if(e==null)return false;return switch(f){case "INVULNERABLE"->e.isInvulnerable();case "SILENT"->e.isSilent();case "GLOWING"->e.isGlowing();case "GRAVITY"->e.hasGravity();default->false;};}
 public static void setFlag(Object o,String f,boolean v){Entity e=H.entity(o);if(e==null)return;switch(f){case "INVULNERABLE"->e.setInvulnerable(v);case "SILENT"->e.setSilent(v);case "GLOWING"->e.setGlowing(v);case "GRAVITY"->e.setGravity(v);}}
 public static void remove(Object o){Entity e=H.entity(o);if(e!=null)e.remove();}
 public static double health(Object o){return o instanceof LivingEntity e?e.getHealth():0;} public static void setHealth(Object o,double v){if(o instanceof LivingEntity e)e.setHealth(Math.max(0,Math.min(e.getAttribute(Attribute.MAX_HEALTH).getValue(),v)));}
 private static Attribute attr(String s){try{return Registry.ATTRIBUTE.get(NamespacedKey.minecraft(s.toLowerCase(Locale.ROOT).replace("minecraft:","")));}catch(Exception e){return null;}}
 public static double attribute(Object o,String s){if(!(o instanceof LivingEntity e))return 0;Attribute a=attr(s);AttributeInstance i=a==null?null:e.getAttribute(a);return i==null?0:i.getValue();}
 public static void setAttribute(Object o,String s,double v){if(o instanceof LivingEntity e){Attribute a=attr(s);AttributeInstance i=a==null?null:e.getAttribute(a);if(i!=null)i.setBaseValue(v);}}
 private static PotionEffectType effect(String s){try{return Registry.POTION_EFFECT_TYPE.get(NamespacedKey.minecraft(s.toLowerCase(Locale.ROOT).replace("minecraft:","")));}catch(Exception e){return null;}}
 public static void addEffect(Object o,String s,double t,double l){if(o instanceof LivingEntity e){PotionEffectType p=effect(s);if(p!=null)e.addPotionEffect(new PotionEffect(p,Math.max(1,(int)t),Math.max(0,(int)l-1)));}}
 public static void removeEffect(Object o,String s){if(o instanceof LivingEntity e){PotionEffectType p=effect(s);if(p!=null)e.removePotionEffect(p);}}
 public static void clearEffects(Object o){if(o instanceof LivingEntity e)e.clearActivePotionEffects();}
 public static boolean hasEffect(Object o,String s){if(!(o instanceof LivingEntity e))return false;PotionEffectType p=effect(s);return p!=null&&e.hasPotionEffect(p);}
 private static Inventory inv(Object o){return o instanceof InventoryHolder h?h.getInventory():null;}
 public static int inventorySize(Object o){Inventory i=inv(o);return i==null?0:i.getSize();}
 public static ItemStack inventoryGet(Object o,double n){Inventory i=inv(o);int x=(int)n;return i==null||x<0||x>=i.getSize()||i.getItem(x)==null?new ItemStack(Material.AIR):i.getItem(x).clone();}
 public static void inventorySet(Object o,double n,Object v){Inventory i=inv(o);int x=(int)n;if(i!=null&&x>=0&&x<i.getSize()){ItemStack it=H.item(v);i.setItem(x,it.getType().isAir()?null:it.clone());}}
 public static void inventoryAdd(Object o,Object v){Inventory i=inv(o);ItemStack it=H.item(v);if(i!=null&&!it.getType().isAir())i.addItem(it.clone());}
 public static void inventoryClear(Object o){Inventory i=inv(o);if(i!=null)i.clear();}
 private static EntityEquipment eq(Object o){return o instanceof LivingEntity e?e.getEquipment():null;}
 public static ItemStack equipmentGet(Object o,String s){EntityEquipment e=eq(o);if(e==null)return new ItemStack(Material.AIR);ItemStack i=switch(s){case "HAND"->e.getItemInMainHand();case "OFF_HAND"->e.getItemInOffHand();case "HEAD"->e.getHelmet();case "CHEST"->e.getChestplate();case "LEGS"->e.getLeggings();case "FEET"->e.getBoots();default->null;};return i==null?new ItemStack(Material.AIR):i.clone();}
 public static void equipmentSet(Object o,String s,Object v){EntityEquipment e=eq(o);if(e==null)return;ItemStack i=H.item(v);ItemStack x=i.getType().isAir()?null:i.clone();switch(s){case "HAND"->e.setItemInMainHand(x);case "OFF_HAND"->e.setItemInOffHand(x);case "HEAD"->e.setHelmet(x);case "CHEST"->e.setChestplate(x);case "LEGS"->e.setLeggings(x);case "FEET"->e.setBoots(x);}}
 }`
  }
});