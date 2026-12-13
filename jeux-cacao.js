/* Canon à cacao — catégorie Jeux et aperçu 3D dédié au wiki. */
(() => {
  const item = {
    id: "canon-cacao",
    name: "Canon à cacao",
    hero: "cacao:canon",
    recipes: ["cacao:canon"],
    description: "Canon en bois tirant des cacahuètes 3D, alimenté avec des fèves de cacao. Tir chargé, chargeur de 8 et Infinité I.",
    category: "jeux"
  };
  if (!window.CATEGORIES.some(c => c.id === "jeux")) {
    window.CATEGORIES.push({id:"jeux", name:"Jeux", icon:"🎮", items:[item]});
  }
  if (!window.RECIPES.some(r => r.id === "cacao:canon")) {
    window.RECIPES.push({
      id:"cacao:canon", ns:"cacao", key:"canon", name:"Canon à cacao",
      type:"minecraft:crafting_shaped", base:"minecraft:paper", model:"cacao:canon",
      custom:{cacao:true,ammo:0},
      cells:["minecraft:oak_planks",null,"minecraft:oak_planks",
             "minecraft:copper_ingot","minecraft:piston","minecraft:copper_ingot",
             null,"minecraft:stick",null],
      pattern:["W W","CPC"," S "],
      ingredients:{W:"#minecraft:planks",C:"minecraft:copper_ingot",P:"minecraft:piston",S:"minecraft:stick"},
      count:1,group:"Canon à cacao",
      purpose:"Canon à projectiles en forme de cacahuète, utilisant les fèves de cacao.",
      usage:"Maintenir puis relâcher le clic droit pour tirer ; Shift + clic droit pour recharger.",
      craftSource:"Canon_Cacao_V8.zip — data/cacao/recipe/canon.json"
    });
  }
  window.WIKI_GUIDES["canon-cacao"] = [
    ["Principe", "Le Canon à cacao est une arme ludique en bois qui projette des cacahuètes 3D. Il utilise des fèves de cacao classiques comme munitions."],
    ["Tir chargé", "Maintiens le clic droit jusqu’à 1,5 seconde, puis relâche pour tirer. Plus la charge est longue, plus les dégâts et la vitesse augmentent. Dégâts annoncés : 1 à 6 cœurs avant armure."],
    ["Recharger", "Accroupis-toi (Shift) et fais un clic droit pour recharger. Chargeur : 8 fèves ; rechargement : 0,75 seconde. Le projectile traverse les herbes et les cultures, mais s’arrête sur les blocs solides."],
    ["Infinité I", "Une fève de cacao enchantée avec Infinité I dans l’inventaire permet d’économiser les munitions. Le chargeur de 8 tirs et son rechargement restent nécessaires."],
    ["Caractéristiques", "Charge maximale : 1,5 s. Portée théorique : 30 blocs. Vitesse prévue : de 6 à 60 blocs/s selon la charge. Rayon de détection : 1,5 bloc. Durabilité : 250 tirs."],
    ["Fabrication", "Première ligne : planche, vide, planche. Deuxième : cuivre, piston, cuivre. Troisième : vide, bâton, vide. Toutes les essences de planches sont acceptées."],
    ["À savoir", "Cette fiche décrit le fonctionnement prévu par la V8. Les valeurs et l’enchantement restent à confirmer en jeu ; le rendu 3D ci-dessus est un aperçu du wiki."]
  ];
  /* Aperçu interactif en 3D dans la visionneuse du site. */
  const svg=(a,b,grain)=>"data:image/svg+xml;charset=utf-8,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16"><rect width="16" height="16" fill="'+a+'"/><path d="M0 3H16M0 9H16M2 0V6M12 9V16M7 6V12" stroke="'+b+'" stroke-width="1" opacity=".58"/><path d="'+grain+'" fill="none" stroke="'+b+'" stroke-width=".6" opacity=".5"/></svg>');
  const texture={
    wood:svg("#a77841","#694123","M1 5H8M5 13H14"),
    woodDark:svg("#684223","#3f291b","M1 6H14M4 13H11"),
    woodLight:svg("#c49a5e","#926737","M3 5H12M0 13H8"),
    steel:svg("#858989","#4f5356","M1 5H15M2 13H10")
  };
  const names=["north","south","west","east","up","down"];
  const cube=(from,to,mat,angle=0,axis="z",origin=[8,8,8])=>{
    const v={from,to,faces:Object.fromEntries(names.map(side=>[side,{uv:[0,0,16,16],texture:"#"+mat}]))};
    if(angle)v.rotation={angle,axis,origin};
    return v;
  };
  const elements=[];
  for(let i=0;i<8;i++){
    const a=45*i;
    elements.push(cube([5.7,12.1,1],[10.3,13.2,14.7],"wood",a));
    elements.push(cube([5.45,12,13.7],[10.55,13.5,15],"woodLight",a));
    elements.push(cube([5.45,12,0],[10.55,13.5,1.1],"woodDark",a));
  }
  elements.push(
    cube([6.7,5.1,5.3],[9.3,8.2,10.5],"woodDark"),
    cube([6.1,0.6,4.0],[9.9,6.1,7.3],"wood",19,"x",[8,5.8,7.3]),
    cube([6.0,1.1,4.0],[10,2.1,7.9],"woodDark",19,"x",[8,5.8,7.3]),
    cube([7.4,5.3,7.0],[8.6,7.9,8.0],"steel"),
    cube([6.9,5.0,8.0],[9.1,5.6,9.0],"steel")
  );
  MODELS["cacao:canon"]={credit:"Canon à cacao — aperçu 3D du wiki",textures:texture,elements};
  if(typeof MODEL_LIBRARY!=="undefined"&&!MODEL_LIBRARY.includes("cacao:canon"))MODEL_LIBRARY.push("cacao:canon");
})();