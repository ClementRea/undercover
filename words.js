/*
 * Banque de mots.
 * Format : [identifiant, nom affiché, "MotA/MotB, MotC/MotD, ..."]
 * Pour ajouter une paire : l'écrire dans la bonne liste, séparée par une virgule.
 * Les doublons (même inversés, même entre deux thèmes) sont retirés tout seuls.
 */
const WORD_SOURCE = [
['miam', 'Nourriture', `
Bonbon/Sucette, Chocolat/Caramel, Croissant/Pain au chocolat, Baguette/Brioche, Pizza/Quiche, Burger/Kebab, Tacos/Burrito, Sushi/Maki, Pâtes/Riz, Lasagnes/Gratin,
Raclette/Fondue, Crêpe/Gaufre, Pancake/Crêpe, Ketchup/Mayonnaise, Moutarde/Wasabi, Sel/Poivre, Sucre/Miel, Confiture/Pâte à tartiner, Beurre/Margarine, Yaourt/Fromage blanc,
Camembert/Brie, Roquefort/Chèvre, Emmental/Comté, Mozzarella/Feta, Parmesan/Gruyère, Jambon/Saucisson, Saucisse/Merguez, Steak/Escalope, Poulet/Dinde, Canard/Oie,
Bœuf/Agneau, Bacon/Lardons, Saumon/Thon, Sardine/Anchois, Crevette/Homard, Crabe/Langouste, Moules/Huîtres, Calamar/Poulpe, Caviar/Foie gras, Pâté/Rillettes,
Œuf au plat/Omelette, Œuf dur/Œuf à la coque, Frites/Chips, Purée/Soupe, Potage/Velouté, Salade/Taboulé, Couscous/Paella, Risotto/Paella, Ramen/Pho, Nem/Rouleau de printemps,
Ravioli/Gnocchi, Spaghetti/Tagliatelles, Macaroni/Coquillettes, Carbonara/Bolognaise, Pesto/Sauce tomate, Houmous/Guacamole, Tarte/Gâteau, Éclair/Religieuse, Macaron/Meringue, Tiramisu/Cheesecake,
Mousse au chocolat/Crème brûlée, Flan/Panna cotta, Glace/Sorbet, Cornet de glace/Esquimau, Cookie/Brownie, Muffin/Cupcake, Donut/Beignet, Beignet/Churros, Madeleine/Financier, Biscuit/Gâteau sec,
Chewing-gum/Bonbon, Réglisse/Guimauve, Marshmallow/Barbe à papa, Popcorn/Barbe à papa, Nougat/Caramel, Dragée/Praline, Céréales/Muesli, Pain de mie/Baguette, Biscotte/Toast, Sandwich/Panini,
Croque-monsieur/Panini, Hot-dog/Sandwich, Wrap/Fajita, Nuggets/Cordon bleu, Poisson pané/Nuggets, Cassoulet/Choucroute, Pot-au-feu/Blanquette, Bœuf bourguignon/Pot-au-feu, Ratatouille/Tian, Tartiflette/Raclette,
Galette des rois/Bûche de Noël, Pain d'épices/Spéculoos, Pop-corn/Cacahuètes, Noix/Noisette, Amande/Pistache, Cacahuète/Noix de cajou, Olive/Cornichon, Câpre/Olive, Vinaigre/Citron, Huile/Beurre,
Vanille/Cannelle, Curry/Paprika, Basilic/Persil, Menthe/Basilic, Thym/Romarin, Safran/Curcuma, Piment/Poivre, Harissa/Tabasco, Sauce soja/Vinaigrette, Chantilly/Crème anglaise,
Tarte Tatin/Crumble, Tarte au citron/Tarte aux pommes, Mille-feuille/Opéra, Paris-Brest/Saint-Honoré, Chouquette/Profiterole, Fraisier/Forêt-Noire, Kouign-amann/Far breton, Cannelé/Baba au rhum, Riz au lait/Semoule au lait, Compote/Confiture,
Tofu/Seitan, Falafel/Boulette de viande, Kebab/Gyros, Samoussa/Nem, Naan/Pita, Bagel/Donut, Bretzel/Bagel, Escargot/Cuisses de grenouille, Boudin/Andouillette, Tartare/Carpaccio
`],
['boire', 'Boissons', `
Café/Thé, Expresso/Cappuccino, Chocolat chaud/Café au lait, Thé/Tisane, Coca-Cola/Pepsi, Limonade/Eau gazeuse, Jus d'orange/Jus de pomme, Sirop/Jus de fruits, Smoothie/Milkshake, Thé glacé/Limonade,
Orangina/Fanta, Red Bull/Café, Eau plate/Eau gazeuse, Lait/Lait d'amande, Lait de coco/Eau de coco, Vin rouge/Vin blanc, Rosé/Vin blanc, Champagne/Cidre, Bière/Cidre, Champagne/Prosecco,
Whisky/Rhum, Vodka/Gin, Tequila/Vodka, Pastis/Get 27, Cognac/Armagnac, Mojito/Caïpirinha, Piña colada/Mojito, Spritz/Kir, Sangria/Punch, Vin chaud/Grog,
Margarita/Daïquiri, Gin tonic/Vodka orange, Porto/Martini, Panaché/Monaco, Pinte/Demi, Paille/Touillette, Verre/Gobelet, Bouteille/Canette, Carafe/Pichet, Tire-bouchon/Décapsuleur,
Tasse/Mug, Thermos/Gourde, Glaçon/Glace pilée, Grenadine/Menthe à l'eau, Bubble tea/Smoothie, Matcha/Thé vert, Kombucha/Thé glacé, Biberon/Gourde, Flûte à champagne/Verre à pied, Cave à vin/Bar
`],
['fruits', 'Fruits et légumes', `
Pomme/Poire, Orange/Mandarine, Citron/Citron vert, Pamplemousse/Orange, Fraise/Framboise, Mûre/Myrtille, Cerise/Raisin, Pêche/Abricot, Nectarine/Pêche, Prune/Pruneau,
Banane/Mangue, Ananas/Mangue, Kiwi/Fruit de la passion, Melon/Pastèque, Noix de coco/Ananas, Litchi/Ramboutan, Figue/Datte, Grenade/Figue, Papaye/Mangue, Cassis/Groseille,
Tomate/Poivron, Carotte/Navet, Concombre/Courgette, Courgette/Aubergine, Potiron/Potimarron, Citrouille/Courge, Brocoli/Chou-fleur, Chou/Salade, Épinards/Blettes, Haricots verts/Petits pois,
Lentilles/Pois chiches, Maïs/Petits pois, Pomme de terre/Patate douce, Oignon/Échalote, Ail/Oignon, Poireau/Asperge, Radis/Betterave, Céleri/Fenouil, Artichaut/Asperge, Champignon/Truffe,
Endive/Laitue, Avocat/Mangue, Roquette/Mâche, Gingembre/Curcuma, Rhubarbe/Céleri, Raisin/Raisin sec, Marron/Châtaigne, Choux de Bruxelles/Brocoli, Haricots rouges/Lentilles, Cornichon/Concombre
`],
['animaux', 'Animaux', `
Chien/Loup, Chat/Tigre, Lion/Tigre, Léopard/Guépard, Panthère/Jaguar, Puma/Lynx, Cheval/Âne, Zèbre/Cheval, Poney/Licorne, Vache/Taureau,
Mouton/Chèvre, Cochon/Sanglier, Cerf/Renne, Biche/Chevreuil, Élan/Renne, Lapin/Lièvre, Hamster/Cochon d'Inde, Souris/Rat, Écureuil/Hamster, Castor/Loutre,
Marmotte/Écureuil, Hérisson/Porc-épic, Taupe/Musaraigne, Renard/Loup, Coyote/Hyène, Ours/Panda, Ours polaire/Pingouin, Koala/Paresseux, Panda/Koala, Kangourou/Wallaby,
Gorille/Chimpanzé, Singe/Lémurien, Orang-outan/Gorille, Éléphant/Mammouth, Rhinocéros/Hippopotame, Girafe/Autruche, Chameau/Dromadaire, Lama/Alpaga, Bison/Buffle, Gazelle/Antilope,
Poule/Coq, Poussin/Caneton, Canard/Cygne, Oie/Cygne, Dinde/Paon, Pigeon/Mouette, Mouette/Goéland, Corbeau/Pie, Moineau/Mésange, Perroquet/Perruche,
Toucan/Perroquet, Aigle/Faucon, Hibou/Chouette, Vautour/Aigle, Pingouin/Manchot, Flamant rose/Cigogne, Héron/Cigogne, Autruche/Émeu, Colibri/Papillon, Chauve-souris/Hibou,
Requin/Orque, Baleine/Cachalot, Dauphin/Orque, Phoque/Otarie, Morse/Phoque, Méduse/Pieuvre, Étoile de mer/Oursin, Hippocampe/Poisson-clown, Poisson rouge/Poisson-clown, Raie/Requin,
Piranha/Requin, Crabe/Écrevisse, Tortue/Escargot, Escargot/Limace, Ver de terre/Limace, Serpent/Anguille, Cobra/Python, Vipère/Couleuvre, Crocodile/Alligator, Lézard/Salamandre,
Caméléon/Iguane, Grenouille/Crapaud, Abeille/Guêpe, Frelon/Guêpe, Mouche/Moustique, Papillon/Libellule, Chenille/Mille-pattes, Fourmi/Termite, Coccinelle/Scarabée, Araignée/Scorpion,
Criquet/Sauterelle, Cigale/Grillon, Cafard/Scarabée, Puce/Pou, Tique/Puce, Labrador/Golden retriever, Berger allemand/Husky, Chihuahua/Teckel, Bouledogue/Carlin, Caniche/Bichon,
Dalmatien/Zèbre, Raton laveur/Panda roux, Mouffette/Putois, Belette/Furet, Tatou/Pangolin, Dinosaure/Dragon, Tyrannosaure/Vélociraptor, Suricate/Marmotte, Ornithorynque/Castor, Niche/Terrier
`],
['transport', 'Transports', `
Moto/Scooter, Vélo/Trottinette, Voiture/Camion, Bus/Tramway, Métro/Train, TGV/Avion, Avion/Hélicoptère, Fusée/Navette spatiale, Montgolfière/Dirigeable, Bateau/Sous-marin,
Voilier/Catamaran, Yacht/Paquebot, Canoë/Kayak, Barque/Pédalo, Jet-ski/Scooter des neiges, Ferry/Péniche, Camping-car/Caravane, Van/Camping-car, Taxi/Uber, Ambulance/Camion de pompiers,
Voiture de police/Ambulance, Tracteur/Tondeuse, Pelleteuse/Bulldozer, Grue/Pelleteuse, Quad/Buggy, Skateboard/Trottinette, Rollers/Skateboard, Monocycle/Vélo, Tandem/Vélo, Calèche/Traîneau,
Téléphérique/Télésiège, Funiculaire/Téléphérique, Ascenseur/Escalator, Cabriolet/Décapotable, Limousine/Corbillard, Ferrari/Lamborghini, Porsche/Ferrari, Renault/Peugeot, Citroën/Peugeot, BMW/Mercedes,
Audi/Mercedes, Tesla/Prius, Smart/Mini Cooper, 2CV/Coccinelle, Volant/Guidon, Frein/Accélérateur, Klaxon/Sirène, Rétroviseur/Pare-brise, Pneu/Roue, Coffre/Boîte à gants,
Ceinture de sécurité/Airbag, Essence/Diesel, Station-service/Aire d'autoroute, Autoroute/Route nationale, Rond-point/Carrefour, Feu rouge/Panneau stop, Péage/Douane, Parking/Garage, Gare/Aéroport, Port/Aéroport,
Permis de conduire/Carte d'identité, Autostop/Covoiturage, Embouteillage/Accident, Radar/Caméra, Amende/Retrait de points, Casque de moto/Casque de vélo, Pilote/Conducteur, Hôtesse de l'air/Contrôleur, Billet de train/Ticket de métro, Valise/Sac à dos
`],
['maison', 'Maison et objets', `
Lit/Canapé, Chaise/Tabouret, Fauteuil/Canapé, Table/Bureau, Armoire/Commode, Étagère/Bibliothèque, Hamac/Balançoire, Matelas/Sommier, Oreiller/Coussin, Couette/Couverture,
Drap/Nappe, Rideau/Store, Tapis/Moquette, Parquet/Carrelage, Lampe/Bougie, Lustre/Lampadaire, Miroir/Fenêtre, Porte/Portail, Clé/Cadenas, Serrure/Poignée,
Sonnette/Interphone, Escalier/Échelle, Ascenseur/Escalier, Balcon/Terrasse, Véranda/Terrasse, Cave/Grenier, Garage/Cabanon, Cuisine/Salle à manger, Salon/Chambre, Douche/Baignoire,
Jacuzzi/Baignoire, Toilettes/Salle de bain, Lavabo/Évier, Robinet/Tuyau, Savon/Gel douche, Shampoing/Après-shampoing, Brosse à dents/Dentifrice, Brosse/Peigne, Sèche-cheveux/Lisseur, Rasoir/Épilateur,
Serviette/Peignoir, Papier toilette/Mouchoir, Coton-tige/Cure-dent, Four/Micro-ondes, Réfrigérateur/Congélateur, Lave-linge/Lave-vaisselle, Sèche-linge/Étendoir, Aspirateur/Balai, Serpillière/Éponge, Poubelle/Corbeille,
Fer à repasser/Lisseur, Grille-pain/Gaufrier, Cafetière/Bouilloire, Mixeur/Robot de cuisine, Friteuse/Air fryer, Barbecue/Plancha, Poêle/Casserole, Cocotte-minute/Casserole, Wok/Poêle, Assiette/Bol,
Fourchette/Couteau, Cuillère/Louche, Spatule/Fouet, Saladier/Passoire, Râpe/Épluche-légumes, Planche à découper/Plateau, Rouleau à pâtisserie/Batte de baseball, Tablier/Blouse, Gant de cuisine/Moufle, Tupperware/Lunch box,
Papier aluminium/Film plastique, Essuie-tout/Serviette en papier, Marteau/Hache, Tournevis/Clé à molette, Vis/Clou, Perceuse/Visseuse, Scie/Tronçonneuse, Pince/Tenaille, Colle/Scotch, Peinture/Papier peint,
Pinceau/Rouleau, Mètre/Règle, Corde/Ficelle, Chaîne/Corde, Briquet/Allumettes, Bougie/Encens, Lampe torche/Bougie, Pile/Batterie, Prise/Interrupteur, Rallonge/Multiprise,
Radiateur/Cheminée, Climatisation/Ventilateur, Éventail/Ventilateur, Horloge/Réveil, Sablier/Chronomètre, Cadre photo/Tableau, Vase/Pot de fleurs, Parapluie/Parasol, Parapluie/Imperméable, Porte-manteau/Cintre,
Panier/Cabas, Boîte/Carton, Aiguille/Épingle, Fil/Laine, Bouton/Fermeture éclair, Machine à coudre/Tricot, Ciseaux/Cutter, Loupe/Jumelles, Télescope/Microscope, Thermomètre/Baromètre,
Balance/Mètre ruban, Tirelire/Coffre-fort, Berceau/Poussette, Couche/Culotte, Tétine/Biberon, Doudou/Peluche, Plaid/Couverture, Bouillotte/Couverture chauffante, Piège à souris/Tapette à mouches, Paillasson/Tapis
`],
['mode', 'Vêtements et beauté', `
Pantalon/Short, Jean/Jogging, Legging/Collants, Jupe/Robe, Robe de mariée/Robe de soirée, Chemise/T-shirt, Polo/Chemise, Pull/Gilet, Sweat à capuche/Pull, Débardeur/T-shirt,
Manteau/Veste, Doudoune/Manteau, Blouson en cuir/Veste en jean, Imperméable/Coupe-vent, Costume/Smoking, Cravate/Nœud papillon, Écharpe/Foulard, Bonnet/Casquette, Chapeau/Casquette, Béret/Bonnet,
Gants/Moufles, Chaussettes/Collants, Chaussettes/Chaussons, Baskets/Chaussures de ville, Bottes/Bottines, Talons aiguilles/Ballerines, Sandales/Tongs, Claquettes/Tongs, Crocs/Sabots, Mocassins/Espadrilles,
Caleçon/Slip, Boxer/Maillot de bain, String/Culotte, Soutien-gorge/Haut de bikini, Bikini/Maillot une pièce, Pyjama/Peignoir, Pyjama/Jogging, Kimono/Peignoir, Kilt/Jupe, Salopette/Combinaison,
Ceinture/Bretelles, Sac à main/Portefeuille, Sac à dos/Cartable, Banane/Sacoche, Lunettes de soleil/Lunettes de vue, Lunettes/Lentilles, Montre/Bracelet, Collier/Bracelet, Bague/Alliance, Boucles d'oreilles/Piercing,
Tatouage/Piercing, Diamant/Rubis, Or/Argent, Couronne/Diadème, Rouge à lèvres/Gloss, Mascara/Eye-liner, Fond de teint/Autobronzant, Vernis/Faux ongles, Parfum/Déodorant, Crème solaire/Crème hydratante,
Barbe/Moustache, Bouc/Barbe, Perruque/Extensions, Frange/Mèche, Queue de cheval/Chignon, Tresse/Dreadlocks, Coupe mulet/Crête, Chauve/Crâne rasé, Bigoudis/Barrette, Chouchou/Barrette,
Nike/Adidas, Puma/Reebok, Lacoste/Ralph Lauren, Gucci/Louis Vuitton, Chanel/Dior, Zara/H&M, Rolex/Cartier, Converse/Vans, Levi's/Diesel, Cuir/Daim,
Velours/Satin, Dentelle/Soie, Laine/Coton, Rayures/Carreaux, Léopard/Zébré, Col roulé/Écharpe, Poncho/Cape, Voile/Capuche, Déguisement/Uniforme, Styliste/Mannequin
`],
['sport', 'Sports', `
Football/Rugby, Football/Futsal, Handball/Basket, Volley/Beach-volley, Tennis/Badminton, Ping-pong/Tennis, Padel/Squash, Golf/Mini-golf, Baseball/Cricket, Hockey/Crosse,
Football américain/Rugby, Boxe/MMA, Judo/Karaté, Lutte/Sumo, Taekwondo/Karaté, Escrime/Kendo, Natation/Plongée, Water-polo/Natation, Plongeon/Saut à l'élastique, Surf/Bodyboard,
Kitesurf/Planche à voile, Paddle/Surf, Ski nautique/Wakeboard, Aviron/Canoë, Ski/Snowboard, Luge/Bobsleigh, Patinage artistique/Hockey sur glace, Ski de fond/Biathlon, Raquettes/Ski de fond, Curling/Pétanque,
Pétanque/Bowling, Billard/Bowling, Fléchettes/Tir à l'arc, Course à pied/Marche, Marathon/Triathlon, Sprint/Course de haies, Relais/Marathon, Saut en hauteur/Saut à la perche, Saut en longueur/Triple saut, Lancer de poids/Lancer de disque,
Javelot/Tir à l'arc, Gymnastique/Danse, Trampoline/Gymnastique, Yoga/Pilates, Musculation/CrossFit, Pompes/Abdos, Haltères/Kettlebell, Tapis de course/Vélo d'appartement, Escalade/Alpinisme, Randonnée/Trek,
Équitation/Polo, Tauromachie/Rodéo, Cyclisme/VTT, BMX/VTT, Formule 1/Rallye, Karting/Autotamponneuses, Motocross/Quad, Parachute/Parapente, Deltaplane/Parapente, Saut à l'élastique/Parachute,
Tour de France/Roland-Garros, Coupe du monde/Jeux olympiques, Euro/Coupe du monde, Ligue des champions/Ligue 1, Roland-Garros/Wimbledon, PSG/OM, Real Madrid/FC Barcelone, Équipe de France/Équipe du Brésil, Penalty/Coup franc, Corner/Touche,
Carton jaune/Carton rouge, Hors-jeu/Faute, Gardien de but/Attaquant, Arbitre/Entraîneur, Capitaine/Entraîneur, Stade/Gymnase, Vestiaire/Douches, Médaille/Trophée, Podium/Médaille, Supporter/Hooligan,
Mi-temps/Prolongations, But/Essai, Panier à trois points/Dunk, Ace/Smash, Raquette/Batte, Ballon/Balle, Sifflet/Chronomètre, Maillot/Dossard, Échauffement/Étirements, Dopage/Triche,
Zidane/Platini, Mbappé/Neymar, Messi/Ronaldo, Pelé/Maradona, Federer/Nadal, Michael Jordan/LeBron James, Usain Bolt/Carl Lewis, Mike Tyson/Mohamed Ali, Teddy Riner/Tony Parker, Schumacher/Hamilton
`],
['loisirs', 'Jeux et loisirs', `
Monopoly/La Bonne Paye, Scrabble/Mots croisés, Mots croisés/Mots fléchés, Sudoku/Mots mêlés, Échecs/Dames, Petits chevaux/Jeu de l'oie, Cluedo/Loup-Garou, Uno/Skip-Bo, Poker/Blackjack, Belote/Tarot,
Bataille/Solitaire, Roulette/Machine à sous, Loto/Jeu à gratter, Casino/Loto, Puzzle/Lego, Lego/Playmobil, Barbie/Poupée, Toupie/Yo-yo, Bilboquet/Yo-yo, Billes/Pogs,
Cache-cache/Chat perché, Colin-maillard/Cache-cache, Marelle/Corde à sauter, Balançoire/Toboggan, Tourniquet/Manège, Bac à sable/Plage, Château gonflable/Trampoline, Grande roue/Montagnes russes, Train fantôme/Maison hantée, Fête foraine/Parc d'attractions,
Disneyland/Parc Astérix, Zoo/Aquarium, Cirque/Fête foraine, Clown/Mime, Magicien/Jongleur, Trapéziste/Funambule, Escape game/Chasse au trésor, Laser game/Paintball, Bowling/Laser game, Karaoké/Blind test,
Dé/Pièce, Dominos/Mikado, Jenga/Mikado, Puissance 4/Morpion, Bataille navale/Démineur, Pictionary/Time's Up, Action ou vérité/Je n'ai jamais, Pierre-feuille-ciseaux/Pile ou face, Rubik's Cube/Puzzle, Cerf-volant/Drone,
Tricot/Crochet, Couture/Broderie, Poterie/Sculpture, Dessin/Peinture, Coloriage/Dessin, Origami/Scrapbooking, Photographie/Vidéo, Lecture/Écriture, Jardinage/Bricolage, Pêche/Chasse,
Camping/Glamping, Tente/Cabane, Pique-nique/Barbecue, Feu de camp/Barbecue, Cinéma/Théâtre, Concert/Festival, Musée/Galerie d'art, Shopping/Brocante, Vide-grenier/Brocante, Sieste/Grasse matinée,
Collection de timbres/Collection de pièces, Astronomie/Astrologie, Horoscope/Voyance, Cartes Pokémon/Cartes Panini, Baby-foot/Billard, Flipper/Borne d'arcade, Pâte à modeler/Argile, Bulles de savon/Ballons, Pistolet à eau/Bombe à eau, Boule de neige/Bonhomme de neige
`],
['jeuxvideo', 'Jeux vidéo', `
Mario/Luigi, Mario/Sonic, Zelda/Pokémon, Mario Kart/Crash Team Racing, Fortnite/PUBG, Call of Duty/Battlefield, Counter-Strike/Valorant, League of Legends/Dota, Minecraft/Roblox, Minecraft/Terraria,
FIFA/PES, Les Sims/Animal Crossing, GTA/Red Dead Redemption, Tetris/Candy Crush, Pac-Man/Space Invaders, Street Fighter/Tekken, Mortal Kombat/Street Fighter, Super Smash Bros/Mario Party, PlayStation/Xbox, Switch/Game Boy,
Wii/Switch, Manette/Joystick, Among Us/Loup-Garou, Fall Guys/Takeshi's Castle, Pikachu/Évoli, Dracaufeu/Tortank, Salamèche/Carapuce, Sacha/Team Rocket, Bowser/Donkey Kong, Princesse Peach/Princesse Zelda,
Yoshi/Toad, Lara Croft/Nathan Drake, Assassin's Creed/Prince of Persia, Resident Evil/Silent Hill, The Last of Us/Resident Evil, God of War/Hercule, Skyrim/The Witcher, World of Warcraft/Dofus, Clash of Clans/Clash Royale, Angry Birds/Flappy Bird,
Rayman/Les Lapins crétins, Just Dance/Guitar Hero, Wii Sports/Wii Fit, Gran Turismo/Need for Speed, Rocket League/FIFA, Overwatch/Team Fortress, Elden Ring/Dark Souls, Boss final/Mini-boss, Game over/Partie gagnée, Streamer/Youtubeur
`],
['cine', 'Films et séries', `
Star Wars/Star Trek, Harry Potter/Le Seigneur des anneaux, Le Hobbit/Le Seigneur des anneaux, Narnia/Harry Potter, Hunger Games/Divergente, Twilight/Vampire Diaries, Titanic/Avatar, Jurassic Park/King Kong, Godzilla/King Kong, Matrix/Inception,
Terminator/RoboCop, Alien/Predator, James Bond/Mission impossible, Jason Bourne/James Bond, Fast and Furious/Taxi, Indiana Jones/Tomb Raider, Pirates des Caraïbes/Peter Pan, Retour vers le futur/Doctor Who, Rocky/Rambo, Gladiator/Troie,
Le Parrain/Scarface, Pulp Fiction/Kill Bill, Joker/Batman, Les Dents de la mer/Sharknado, Scream/Halloween, Saw/Destination finale, L'Exorciste/Conjuring, Ça/Shining, Chucky/Annabelle, SOS Fantômes/Men in Black,
Intouchables/Bienvenue chez les Ch'tis, Le Dîner de cons/Le Père Noël est une ordure, Les Bronzés/Camping, OSS 117/James Bond, La Grande Vadrouille/La Soupe aux choux, Les Visiteurs/Kaamelott, Le Gendarme de Saint-Tropez/Les Bronzés, Amélie Poulain/La La Land, Léon/Nikita, Le Cinquième Élément/Star Wars,
Maman j'ai raté l'avion/Le Grinch, Forrest Gump/Seul au monde, La La Land/Grease, Dirty Dancing/Grease, Pretty Woman/Coup de foudre à Notting Hill, Le Loup de Wall Street/Gatsby le Magnifique, Barbie/Oppenheimer, Dune/Mad Max, Interstellar/Gravity, Very Bad Trip/Projet X,
Friends/How I Met Your Mother, The Big Bang Theory/Friends, Game of Thrones/Vikings, Breaking Bad/Narcos, La Casa de Papel/Prison Break, Stranger Things/Ça, Squid Game/Alice in Borderland, The Walking Dead/The Last of Us, Lost/Koh-Lanta, Peaky Blinders/Gangs of New York,
Dr House/Grey's Anatomy, Urgences/Grey's Anatomy, Sherlock/Columbo, Les Experts/NCIS, Dexter/You, Black Mirror/Westworld, Desperate Housewives/Gossip Girl, Sex Education/Euphoria, Malcolm/Ma famille d'abord, The Office/Brooklyn Nine-Nine,
Mercredi/La Famille Addams, Un gars une fille/Scènes de ménages, Plus belle la vie/Demain nous appartient, H/Caméra Café, Lupin/Sherlock Holmes, The Crown/Downton Abbey, Bridgerton/Orgueil et Préjugés, Les Simpson/Les Griffin, South Park/Les Simpson, Rick et Morty/Futurama,
Leonardo DiCaprio/Brad Pitt, Tom Cruise/Tom Hanks, Johnny Depp/Orlando Bloom, Will Smith/Denzel Washington, Angelina Jolie/Scarlett Johansson, Emma Watson/Emma Stone, Jean Dujardin/Omar Sy, Louis de Funès/Bourvil, Gérard Depardieu/Jean Reno, Marion Cotillard/Sophie Marceau,
Dany Boon/Kad Merad, Gad Elmaleh/Jamel Debbouze, Charlie Chaplin/Mr Bean, Steven Spielberg/George Lucas, Quentin Tarantino/Martin Scorsese, Netflix/Amazon Prime, Oscar/Palme d'or, Film d'horreur/Thriller, Comédie/Parodie, Bande-annonce/Générique
`],
['anime', 'Dessins animés et héros', `
Batman/Superman, Spider-Man/Ant-Man, Iron Man/Batman, Hulk/Shrek, Thor/Hercule, Captain America/Superman, Wonder Woman/Captain Marvel, Wolverine/Edward aux mains d'argent, Deadpool/Spider-Man, Joker/Harley Quinn,
Thanos/Dark Vador, Avengers/Justice League, X-Men/Les Quatre Fantastiques, Flash/Sonic, Aquaman/La Petite Sirène, Catwoman/Black Widow, Robin/Watson, Zorro/Batman, Robin des Bois/Zorro, Tarzan/Mowgli,
Le Roi lion/Bambi, La Reine des neiges/Raiponce, Cendrillon/Blanche-Neige, La Belle au bois dormant/Blanche-Neige, La Belle et la Bête/Shrek, Aladdin/Ali Baba, Mulan/Pocahontas, Vaiana/Lilo et Stitch, Pinocchio/Pierrot, Peter Pan/Petit Prince,
Dumbo/Bambi, Les 101 Dalmatiens/Les Aristochats, Le Livre de la jungle/Tarzan, Alice au pays des merveilles/Le Magicien d'Oz, Toy Story/Cars, Nemo/Dory, Ratatouille/Stuart Little, Les Indestructibles/Les Quatre Fantastiques, Monstres et Compagnie/Vice-versa, WALL-E/R2-D2,
Moi moche et méchant/Megamind, Minions/Schtroumpfs, L'Âge de glace/Madagascar, Kung Fu Panda/Karaté Kid, Mickey/Minnie, Mickey/Bugs Bunny, Donald/Daffy Duck, Dingo/Pluto, Winnie l'ourson/Paddington, Tic et Tac/Alvin et les Chipmunks,
Tom et Jerry/Titi et Grosminet, Bip Bip et Coyote/Tom et Jerry, Scooby-Doo/Idéfix, Bob l'éponge/Patrick, Tintin/Spirou, Astérix/Obélix, Lucky Luke/Les Dalton, Gaston Lagaffe/Titeuf, Milou/Idéfix, Garfield/Le Chat potté,
Dora/Diego, Peppa Pig/Petit Ours brun, Oui-Oui/T'choupi, Babar/Dumbo, Casimir/Barney, Télétubbies/Bisounours, Power Rangers/Tortues Ninja, Totally Spies/Winx, Pat Patrouille/Sam le pompier, Miraculous/Totally Spies,
Naruto/Sasuke, Naruto/One Piece, Dragon Ball/One Piece, Son Goku/Vegeta, Luffy/Jack Sparrow, Death Note/Code Geass, L'Attaque des titans/Demon Slayer, Pokémon/Digimon, Pokémon/Yu-Gi-Oh!, Sailor Moon/Cardcaptor Sakura,
Olive et Tom/Jeanne et Serge, Nicky Larson/Cobra, Albator/Capitaine Flam, Chevaliers du Zodiaque/Dragon Ball, Mon voisin Totoro/Le Voyage de Chihiro, Hello Kitty/Pusheen, Harry Potter/Ron Weasley, Dumbledore/Gandalf, Voldemort/Sauron, Dobby/Gollum,
Dark Vador/Kylo Ren, Yoda/Maître Splinter, Chewbacca/Yéti, Princesse Leia/Princesse Mononoké, Gandalf/Merlin, Père Fouras/Merlin, Capitaine Crochet/Jack Sparrow, Maléfique/Ursula, Cruella/Maléfique, Shrek/L'Âne de Shrek
`],
['musique', 'Musique', `
Guitare/Ukulélé, Guitare/Basse, Piano/Orgue, Synthétiseur/Piano, Violon/Violoncelle, Contrebasse/Violoncelle, Harpe/Lyre, Flûte/Clarinette, Saxophone/Trompette, Trombone/Trompette,
Tambour/Batterie, Djembé/Bongos, Tambourin/Maracas, Triangle/Cloche, Accordéon/Harmonica, Cornemuse/Accordéon, Banjo/Guitare, Xylophone/Piano, Microphone/Mégaphone, Casque audio/Écouteurs,
Enceinte/Amplificateur, Vinyle/CD, Cassette/CD, Radio/Podcast, Spotify/Deezer, Rock/Métal, Punk/Rock, Rap/Slam, RnB/Soul, Jazz/Blues,
Reggae/Ska, Techno/House, Électro/Disco, Opéra/Comédie musicale, Musique classique/Jazz, Salsa/Bachata, Tango/Valse, Valse/Slow, Hip-hop/Breakdance, Danse classique/Danse contemporaine,
Flamenco/Tango, Zumba/Aérobic, Claquettes/Danse irlandaise, French cancan/Cabaret, Macarena/La Danse des canards, Chorale/Orchestre, Chef d'orchestre/Chef de chœur, DJ/Animateur, Chanteur/Rappeur, Solo/Duo,
Refrain/Couplet, Paroles/Mélodie, Partition/Tablature, Album/Single, Berceuse/Comptine, Hymne national/Chant de Noël, Frère Jacques/Au clair de la lune, La Marseillaise/Le Chant des partisans, Beatles/Rolling Stones, Queen/ABBA,
Michael Jackson/Prince, Elvis Presley/Johnny Hallyday, Madonna/Lady Gaga, Beyoncé/Rihanna, Shakira/Jennifer Lopez, Britney Spears/Christina Aguilera, Taylor Swift/Ariana Grande, Billie Eilish/Lorde, Justin Bieber/Justin Timberlake, Bruno Mars/The Weeknd,
Ed Sheeran/James Blunt, Adele/Amy Winehouse, Coldplay/U2, Scorpions/Aerosmith, Metallica/Iron Maiden, Nirvana/Red Hot Chili Peppers, Daft Punk/Justice, David Guetta/DJ Snake, Bob Marley/Alpha Blondy, Eminem/50 Cent,
Drake/Kanye West, Jul/SCH, Booba/Kaaris, Orelsan/Bigflo et Oli, Nekfeu/Orelsan, IAM/NTM, PNL/Jul, Ninho/SCH, Stromae/Orelsan, Aya Nakamura/Wejdene,
Angèle/Clara Luciani, Céline Dion/Lara Fabian, Édith Piaf/Dalida, Mylène Farmer/Vanessa Paradis, Jean-Jacques Goldman/Francis Cabrel, Jacques Brel/Georges Brassens, Charles Aznavour/Gilbert Bécaud, Serge Gainsbourg/Alain Bashung, Renaud/Bénabar, Patrick Bruel/Marc Lavoine,
Patrick Sébastien/Bézu, Claude François/Joe Dassin, Louane/Vitaa, Soprano/Black M, Gims/Dadju, Indochine/Téléphone, Mozart/Beethoven, Bach/Vivaldi, The Voice/Star Academy, Eurovision/Victoires de la musique
`],
['gens', 'Célébrités et histoire', `
Napoléon/Jules César, Louis XIV/Napoléon, Cléopâtre/Néfertiti, Jeanne d'Arc/Marie-Antoinette, Charlemagne/Clovis, Vercingétorix/Astérix, Christophe Colomb/Marco Polo, Alexandre le Grand/Jules César, Robespierre/Danton, Charles de Gaulle/Winston Churchill,
Barack Obama/Joe Biden, Donald Trump/Boris Johnson, Emmanuel Macron/François Hollande, Nicolas Sarkozy/François Hollande, Jacques Chirac/François Mitterrand, John F. Kennedy/Abraham Lincoln, Gandhi/Nelson Mandela, Martin Luther King/Nelson Mandela, Che Guevara/Fidel Castro, Reine Elizabeth II/Lady Di,
Prince William/Prince Harry, Kate Middleton/Meghan Markle, Le pape/Le dalaï-lama, Mère Teresa/L'abbé Pierre, Albert Einstein/Isaac Newton, Stephen Hawking/Albert Einstein, Marie Curie/Louis Pasteur, Galilée/Copernic, Thomas Edison/Nikola Tesla, Charles Darwin/Louis Pasteur,
Léonard de Vinci/Michel-Ange, Pablo Picasso/Salvador Dalí, Vincent van Gogh/Claude Monet, Andy Warhol/Banksy, Frida Kahlo/Pablo Picasso, Victor Hugo/Émile Zola, Molière/Shakespeare, Voltaire/Rousseau, Baudelaire/Rimbaud, Jean de La Fontaine/Charles Perrault,
Jules Verne/H. G. Wells, Agatha Christie/Arthur Conan Doyle, Stephen King/Edgar Allan Poe, J. K. Rowling/J. R. R. Tolkien, Sigmund Freud/Carl Jung, Platon/Socrate, Karl Marx/Lénine, Steve Jobs/Bill Gates, Elon Musk/Jeff Bezos, Mark Zuckerberg/Elon Musk,
Neil Armstrong/Thomas Pesquet, Thomas Pesquet/Commandant Cousteau, Coco Chanel/Karl Lagerfeld, Marilyn Monroe/Brigitte Bardot, Kim Kardashian/Paris Hilton, Coluche/Pierre Desproges, Squeezie/Cyprien, Cyprien/Natoo, MrBeast/Squeezie, Cyril Hanouna/Nagui,
Nagui/Jean-Luc Reichmann, Denis Brogniart/Laurent Ournac, Stéphane Plaza/Valérie Damidot, Philippe Etchebest/Cyril Lignac, Gordon Ramsay/Philippe Etchebest, Al Capone/Pablo Escobar, Bonnie/Clyde, Jack l'Éventreur/Landru, Pharaon/Empereur, Roi/Président,
Chevalier/Samouraï, Gladiateur/Chevalier, Viking/Pirate, Cow-boy/Indien, Romain/Gaulois, Homme de Cro-Magnon/Homme de Néandertal, Mousquetaire/Chevalier, Ninja/Samouraï, Corsaire/Pirate, Druide/Sorcier,
Révolution française/Mai 68, Première Guerre mondiale/Seconde Guerre mondiale, Moyen Âge/Renaissance, Préhistoire/Antiquité, Guillotine/Chaise électrique, Catapulte/Canon, Arc/Arbalète, Épée/Sabre, Bouclier/Armure, Château fort/Palais
`],
['lieux', 'Pays, villes et monuments', `
France/Belgique, Suisse/Belgique, Espagne/Portugal, Italie/Espagne, Allemagne/Autriche, Angleterre/Irlande, Écosse/Irlande, Suède/Norvège, Finlande/Danemark, Islande/Groenland,
Pologne/Russie, Grèce/Turquie, Croatie/Grèce, Maroc/Tunisie, Algérie/Maroc, Égypte/Jordanie, Sénégal/Côte d'Ivoire, Afrique du Sud/Kenya, Madagascar/La Réunion, Île Maurice/Maldives,
États-Unis/Canada, Mexique/Colombie, Brésil/Argentine, Pérou/Bolivie, Cuba/Jamaïque, Chine/Japon, Japon/Corée du Sud, Thaïlande/Vietnam, Inde/Pakistan, Indonésie/Philippines,
Australie/Nouvelle-Zélande, Guadeloupe/Martinique, Corse/Sardaigne, Sicile/Corse, Hawaï/Tahiti, Dubaï/Qatar, Monaco/Luxembourg, Paris/Londres, Marseille/Nice, Lyon/Marseille,
Bordeaux/Toulouse, Lille/Strasbourg, Nantes/Rennes, Bretagne/Normandie, Alsace/Lorraine, Provence/Côte d'Azur, New York/Los Angeles, Las Vegas/Monaco, Miami/Los Angeles, San Francisco/New York,
Rome/Athènes, Venise/Amsterdam, Barcelone/Madrid, Lisbonne/Porto, Berlin/Munich, Bruxelles/Genève, Tokyo/Séoul, Pékin/Shanghai, Bangkok/Bali, Rio de Janeiro/Buenos Aires,
Marrakech/Casablanca, Prague/Budapest, Moscou/Saint-Pétersbourg, Montréal/Québec, Sydney/Melbourne, Tour Eiffel/Tour de Pise, Arc de Triomphe/Tour Eiffel, Notre-Dame de Paris/Sacré-Cœur, Louvre/Château de Versailles, Château de Versailles/Château de Chambord,
Champs-Élysées/Times Square, Statue de la Liberté/Christ Rédempteur, Big Ben/Tour Eiffel, Colisée/Arènes de Nîmes, Pyramides/Sphinx, Taj Mahal/Mosquée bleue, Muraille de Chine/Mur de Berlin, Machu Picchu/Pyramides, Stonehenge/Île de Pâques, Mont Saint-Michel/Rocamadour,
Mont Blanc/Everest, Alpes/Pyrénées, Vosges/Jura, Kilimandjaro/Everest, Etna/Vésuve, Grand Canyon/Gorges du Verdon, Chutes du Niagara/Geysers, Sahara/Antarctique, Amazonie/Savane, Pôle Nord/Pôle Sud,
Seine/Loire, Rhône/Garonne, Nil/Amazone, Méditerranée/Atlantique, Pacifique/Atlantique, Mer Morte/Mer Rouge, Triangle des Bermudes/Atlantide, Maison-Blanche/Élysée, Hollywood/Bollywood, Vatican/Jérusalem
`],
['nature', 'Nature et espace', `
Soleil/Lune, Étoile/Planète, Étoile filante/Comète, Mars/Jupiter, Saturne/Jupiter, Terre/Mars, Galaxie/Trou noir, Astronaute/Extraterrestre, Éclipse/Aurore boréale, Lever du soleil/Coucher du soleil,
Pluie/Neige, Grêle/Neige, Orage/Tempête, Éclair/Tonnerre, Tornade/Ouragan, Tsunami/Inondation, Tremblement de terre/Éruption volcanique, Avalanche/Éboulement, Brouillard/Nuage, Arc-en-ciel/Aurore boréale,
Vent/Tempête, Canicule/Sécheresse, Verglas/Neige, Givre/Rosée, Glacier/Iceberg, Montagne/Colline, Volcan/Montagne, Falaise/Ravin, Grotte/Tunnel, Vallée/Canyon,
Forêt/Jungle, Bois/Forêt, Désert/Plage, Oasis/Mirage, Savane/Désert, Prairie/Champ, Marais/Étang, Lac/Étang, Rivière/Fleuve, Ruisseau/Rivière,
Cascade/Fontaine, Océan/Mer, Vague/Marée, Île/Presqu'île, Plage/Dune, Sable/Gravier, Galet/Coquillage, Corail/Algue, Rocher/Caillou, Boue/Sable mouvant,
Rose/Tulipe, Marguerite/Pâquerette, Tournesol/Marguerite, Coquelicot/Rose, Muguet/Jonquille, Lavande/Lilas, Orchidée/Lys, Pissenlit/Trèfle, Violette/Pensée, Cactus/Aloe vera,
Chêne/Hêtre, Sapin/Pin, Bouleau/Peuplier, Saule pleureur/Palmier, Palmier/Cocotier, Olivier/Vigne, Bonsaï/Cactus, Bambou/Roseau, Fougère/Mousse, Lierre/Liane,
Branche/Racine, Feuille/Pétale, Écorce/Tronc, Gland/Marron, Pomme de pin/Gland, Ortie/Ronce, Gazon/Foin, Buisson/Haie, Jardin/Potager, Serre/Potager,
Printemps/Automne, Été/Hiver, Jour/Nuit, Aube/Crépuscule, Nid/Ruche, Toile d'araignée/Filet, Fossile/Squelette, Plume/Poil, Corne/Défense, Empreinte/Trace,
Charbon/Bois, Pétrole/Gaz, Éolienne/Moulin, Panneau solaire/Éolienne, Recyclage/Compost, Pollution/Réchauffement climatique, Feu/Lave, Fumée/Vapeur, Cendre/Poussière, Glace/Verre
`],
['metiers', 'Métiers', `
Médecin/Infirmier, Dentiste/Orthodontiste, Chirurgien/Boucher, Vétérinaire/Médecin, Pharmacien/Médecin, Psychologue/Psychiatre, Kinésithérapeute/Ostéopathe, Sage-femme/Pédiatre, Opticien/Ophtalmologue, Ambulancier/Pompier,
Policier/Gendarme, Pompier/Policier, Militaire/Policier, Détective/Espion, Garde du corps/Videur, Avocat/Juge, Notaire/Avocat, Professeur/Directeur, Maîtresse d'école/Nounou, Baby-sitter/Animateur de colo,
Boulanger/Pâtissier, Boucher/Poissonnier, Cuisinier/Boulanger, Serveur/Barman, Sommelier/Barman, Fleuriste/Jardinier, Agriculteur/Jardinier, Berger/Cow-boy, Pêcheur/Marin, Bûcheron/Menuisier,
Maçon/Architecte, Plombier/Électricien, Peintre en bâtiment/Artiste peintre, Mécanicien/Garagiste, Couvreur/Ramoneur, Serrurier/Cambrioleur, Coiffeur/Barbier, Esthéticienne/Maquilleur, Couturier/Cordonnier, Bijoutier/Horloger,
Facteur/Livreur, Chauffeur de taxi/Chauffeur de bus, Routier/Livreur, Éboueur/Balayeur, Femme de ménage/Majordome, Concierge/Gardien d'immeuble, Caissier/Vendeur, Banquier/Comptable, Trader/Banquier, Agent immobilier/Vendeur de voitures,
Secrétaire/Assistant, Patron/Manager, Stagiaire/Apprenti, Journaliste/Écrivain, Présentateur météo/Journaliste, Photographe/Caméraman, Réalisateur/Acteur, Acteur/Humoriste, Cascadeur/Acteur, Danseur/Chorégraphe,
Influenceur/Mannequin, Développeur/Hacker, Informaticien/Développeur, Graphiste/Illustrateur, Scientifique/Inventeur, Archéologue/Paléontologue, Astronaute/Pilote d'avion, Steward/Serveur, Guide touristique/Conférencier, Bibliothécaire/Libraire,
Prêtre/Moine, Bonne sœur/Prêtre, Imam/Rabbin, Croque-mort/Fossoyeur, Maire/Député, Ministre/Président, Diplomate/Espion, Traducteur/Interprète, Maître-nageur/Moniteur de ski, Coach sportif/Entraîneur,
Voyante/Magicien, Clown/Père Noël, Bourreau/Boucher, Dompteur/Dresseur de chiens, Taxidermiste/Vétérinaire, Apiculteur/Éleveur, Viticulteur/Agriculteur, Bénévole/Stagiaire, Chômeur/Retraité, Arbitre/Juge
`],
['ecole', 'École et travail', `
Stylo/Crayon, Stylo/Feutre, Crayon de couleur/Feutre, Gomme/Effaceur, Règle/Équerre, Compas/Rapporteur, Cahier/Classeur, Agenda/Calendrier, Livre/Magazine, Dictionnaire/Encyclopédie,
Trousse/Cartable, Post-it/Marque-page, Surligneur/Marqueur, Agrafeuse/Trombone, Trombone/Punaise, Tableau noir/Tableau blanc, Craie/Feutre, Calculatrice/Boulier, Enveloppe/Colis, Lettre/Carte postale,
Timbre/Autocollant, Tampon/Signature, École/Collège, Lycée/Université, Crèche/Garderie, Bibliothèque/Librairie, Cantine/Restaurant, Récréation/Pause-café, Salle de classe/Salle de réunion, Internat/Colonie de vacances,
Mathématiques/Physique, Chimie/Cuisine, Histoire/Géographie, Biologie/Chimie, Français/Philosophie, Anglais/Espagnol, Allemand/Néerlandais, Latin/Grec, Éducation civique/Histoire, Arts plastiques/Musique,
Addition/Multiplication, Soustraction/Division, Triangle/Pyramide, Carré/Rectangle, Cercle/Ovale, Cube/Dé, Fraction/Pourcentage, Mètre/Kilomètre, Verbe/Adjectif, Virgule/Point,
Point d'exclamation/Point d'interrogation, Accent/Apostrophe, Synonyme/Contraire, Dictée/Récitation, Poème/Chanson, Roman/Nouvelle, Conte/Fable, Exposé/Discours, Examen/Contrôle, Brevet/Baccalauréat,
Antisèche/Brouillon, Diplôme/Médaille, Bulletin de notes/Fiche de paie, Bonne note/Augmentation, Heure de colle/Punition, Redoublement/Licenciement, Devoirs/Télétravail, Vacances scolaires/Jours fériés, Rentrée/Lundi, Élève/Étudiant,
Premier de la classe/Chouchou du prof, Cancre/Clown de la classe, Surveillant/Gardien de prison, Délégué de classe/Syndicaliste, Entretien d'embauche/Premier rendez-vous, CV/Lettre de motivation, CDI/CDD, Grève/Manifestation, Réunion/Visioconférence, Open space/Salle d'attente,
Salaire/Argent de poche, Prime/Pourboire, Retraite/Vacances, Démission/Licenciement, Collègue/Voisin, Photo de classe/Photo de famille, Sortie scolaire/Séminaire d'entreprise, Badge/Carte de visite, Imprimante/Photocopieuse, Pointeuse/Horloge
`],
['techno', 'Techno et internet', `
Ordinateur/Tablette, Ordinateur portable/Ordinateur fixe, Smartphone/Tablette, iPhone/Samsung, Apple/Microsoft, Windows/Linux, Clavier/Souris, Écran/Télévision, Télévision/Vidéoprojecteur, Télécommande/Manette,
Clé USB/Disque dur, Disquette/CD, Chargeur/Batterie externe, Câble/Bluetooth, Wi-Fi/4G, Appareil photo/Caméra, Webcam/Caméra de surveillance, Selfie/Portrait, Photo/Vidéo, Polaroid/Photomaton,
Montre connectée/Bracelet connecté, Siri/Alexa, ChatGPT/Google, Robot/Intelligence artificielle, Robot/Androïde, Drone/Hélicoptère, Casque VR/Lunettes 3D, Imprimante 3D/Imprimante, GPS/Boussole, Google Maps/Waze,
Facebook/Instagram, Instagram/Snapchat, TikTok/YouTube, Twitter/Facebook, LinkedIn/Tinder, WhatsApp/Messenger, Discord/Skype, Zoom/Teams, Twitch/YouTube, Pinterest/Instagram,
SMS/E-mail, Appel/Message vocal, Emoji/GIF, Mème/GIF, Like/Commentaire, Story/Post, Abonné/Ami Facebook, Hashtag/Arobase, Spam/Publicité, Virus informatique/Bug,
Mot de passe/Code PIN, Empreinte digitale/Reconnaissance faciale, Cookies/Pop-up, Hacker/Troll, Wikipédia/Encyclopédie, Amazon/eBay, Leboncoin/Vinted, Amazon/AliExpress, Uber Eats/Deliveroo, Airbnb/Booking,
Tinder/Meetic, PayPal/Carte bancaire, Bitcoin/Euro, Cabine téléphonique/Téléphone fixe, Minitel/Fax, Talkie-walkie/Téléphone, Répondeur/Messagerie, Sonnerie/Vibreur, Mode avion/Mode silencieux, Capture d'écran/Photocopie,
Site web/Application, Blog/Journal intime, Podcast/Livre audio, Liseuse/Livre, Corbeille/Archive, Copier-coller/Plagiat, Mise à jour/Redémarrage, Télécharger/Streamer, QR code/Code-barres, Écran cassé/Batterie vide
`],
['marques', 'Marques et magasins', `
McDonald's/Burger King, KFC/McDonald's, Subway/McDonald's, Domino's/Pizza Hut, Starbucks/Columbus Café, Carrefour/Leclerc, Lidl/Aldi, Auchan/Intermarché, Monoprix/Franprix, Picard/Thiriet,
Ikea/Conforama, Castorama/Leroy Merlin, Fnac/Darty, Fnac/Cultura, Décathlon/Intersport, Sephora/Yves Rocher, Action/Gifi, Nutella/Kinder, Kinder Bueno/Kinder Surprise, Snickers/Mars,
Twix/KitKat, Bounty/Mars, M&M's/Smarties, Toblerone/Milka, Milka/Lindt, Ferrero Rocher/Mon Chéri, Haribo/Carambar, Carambar/Malabar, Fraise Tagada/Dragibus, Tic Tac/Mentos,
Oreo/Prince, BN/Prince, Pringles/Lay's, Curly/Monster Munch, Babybel/Kiri, La Vache qui rit/Kiri, Boursin/Saint Môret, Danette/La Laitière, Nesquik/Banania, Nespresso/Senseo,
Evian/Volvic, Perrier/Badoit, Heineken/1664, Oasis/Capri-Sun, Ricard/Heineken, Maggi/Knorr, Panzani/Barilla, Kellogg's/Nesquik, Herta/Fleury Michon, Ben & Jerry's/Häagen-Dazs,
Magnum/Cornetto, Colgate/Signal, Dove/Nivea, Durex/Manix, Pampers/Huggies, Kleenex/Lotus, Bic/Stabilo, Dyson/Moulinex, Samsung/Sony, Netflix/Canal+,
TF1/M6, France 2/TF1, Orange/SFR, Free/Bouygues Telecom, EDF/Engie, La Poste/Chronopost, SNCF/RATP, Air France/Ryanair, Michelin/Total, Disney/Pixar
`],
['tele', 'Télé et culture française', `
Koh-Lanta/Fort Boyard, Pékin Express/Koh-Lanta, Top Chef/MasterChef, Le Meilleur Pâtissier/Top Chef, Les Marseillais/Les Ch'tis, Secret Story/Loft Story, L'amour est dans le pré/Mariés au premier regard, Danse avec les stars/The Voice, Mask Singer/The Voice, La France a un incroyable talent/Star Academy,
Questions pour un champion/Qui veut gagner des millions, Les Douze Coups de midi/N'oubliez pas les paroles, Le Juste Prix/La Roue de la fortune, Des chiffres et des lettres/Motus, Burger Quiz/Questions pour un champion, Intervilles/Fort Boyard, Le journal de 20h/La météo, Télé-réalité/Documentaire, Animateur télé/Candidat, Jeu télévisé/Tirage du loto,
Miss France/Miss Univers, Miss France/Mannequin, Les Guignols/Le Petit Journal, Quotidien/Touche pas à mon poste, C'est pas sorcier/E=M6, Thalassa/Des racines et des ailes, Capital/Zone interdite, Enquête exclusive/Faites entrer l'accusé, D&CO/Maison à vendre, Super Nanny/Pascal le grand frère,
Béret/Baguette, Marinière/Béret, Marianne/Statue de la Liberté, Coq/Aigle, 14 Juillet/Nouvel An, 1er avril/Mardi gras, Le Petit Prince/Le Petit Nicolas, Les Misérables/Notre-Dame de Paris, Arsène Lupin/Zorro, Fantômas/Arsène Lupin,
La Joconde/La Vénus de Milo, Le Cri/La Joconde, Le Corbeau et le Renard/La Cigale et la Fourmi, Le Petit Chaperon rouge/Boucle d'or, Les Trois Petits Cochons/Le Loup et les Sept Chevreaux, Hansel et Gretel/Le Petit Poucet, Barbe bleue/Barbe noire, Le Chat botté/Le Petit Poucet, Martine/Caroline, Où est Charlie/Le Livre des records,
Le Parisien/L'Équipe, Le Monde/Le Figaro, Closer/Voici, Télé 7 Jours/Télé Loisirs, Picsou Magazine/Le Journal de Mickey, Bison futé/Météo France, Sécurité sociale/Mutuelle, Impôts/Amende, Élection présidentielle/Élection de Miss France, Assemblée nationale/Sénat
`],
['fetes', 'Fêtes et fantastique', `
Noël/Nouvel An, Noël/Anniversaire, Pâques/Noël, Halloween/Carnaval, Saint-Valentin/Fête des mères, Fête des mères/Fête des pères, Saint-Patrick/Oktoberfest, Père Noël/Saint Nicolas, Lutin/Nain, Renne/Traîneau,
Sapin de Noël/Crèche de Noël, Guirlande/Boule de Noël, Calendrier de l'Avent/Œufs de Pâques, Chocolat de Pâques/Calendrier de l'Avent, Cadeau/Surprise, Papier cadeau/Ruban, Bougie d'anniversaire/Feu d'artifice, Pétard/Feu d'artifice, Confettis/Serpentins, Ballon de baudruche/Confettis,
Déguisement/Masque, Citrouille d'Halloween/Épouvantail, Mariage/Baptême, Mariage/Pacs, Enterrement de vie de garçon/Enterrement de vie de jeune fille, Divorce/Rupture, Fiançailles/Mariage, Témoin/Demoiselle d'honneur, Enterrement/Mariage, Anniversaire surprise/Poisson d'avril,
Vampire/Loup-garou, Zombie/Momie, Fantôme/Esprit, Squelette/Fantôme, Sorcière/Fée, Fée/Sirène, Licorne/Pégase, Dragon/Dinosaure, Elfe/Lutin, Ogre/Géant,
Troll/Ogre, Gobelin/Troll, Centaure/Minotaure, Méduse/Sirène, Phénix/Dragon, Griffon/Pégase, Yéti/Bigfoot, Monstre du Loch Ness/Kraken, Ange/Démon, Diable/Démon,
Paradis/Enfer, Dieu/Diable, Zeus/Poséidon, Hercule/Achille, Cupidon/Ange, Thor/Zeus, Petite souris/Père Noël, Marchand de sable/Petite souris, Croquemitaine/Loup-garou, Génie de la lampe/Bonne fée,
Baguette magique/Balai volant, Potion/Poison, Boule de cristal/Cartes de tarot, Malédiction/Mauvais sort, Trèfle à quatre feuilles/Fer à cheval, Chat noir/Vendredi 13, Tapis volant/Balai volant, Château hanté/Cimetière, Cercueil/Tombe, Trésor/Butin,
Télépathie/Télékinésie, Invisibilité/Téléportation, Voyage dans le temps/Téléportation, OVNI/Étoile filante, Fin du monde/Apocalypse zombie, Rêve/Cauchemar, Vœu/Prière, Miracle/Magie, Horoscope chinois/Signe du zodiaque, Superstition/Religion
`],
['corps', 'Corps et santé', `
Main/Pied, Doigt/Orteil, Pouce/Index, Ongle/Griffe, Bras/Jambe, Coude/Genou, Poignet/Cheville, Épaule/Hanche, Dos/Ventre, Nombril/Téton,
Fesses/Cuisses, Cou/Gorge, Nez/Oreille, Œil/Oreille, Bouche/Nez, Lèvres/Langue, Dent/Os, Dent de sagesse/Dent de lait, Menton/Joue, Front/Joue,
Sourcil/Cil, Cheveux/Poils, Cerveau/Cœur, Foie/Rein, Estomac/Intestin, Poumon/Cœur, Muscle/Os, Sang/Sueur, Larme/Sueur, Salive/Morve,
Grain de beauté/Tache de rousseur, Bouton/Verrue, Ride/Cicatrice, Bleu/Bosse, Cerne/Ride, Rhume/Grippe, Toux/Éternuement, Hoquet/Rot, Rot/Pet, Ronflement/Bâillement,
Fièvre/Coup de soleil, Migraine/Gueule de bois, Gastro/Intoxication alimentaire, Varicelle/Rougeole, Allergie/Asthme, Angine/Otite, Carie/Appareil dentaire, Entorse/Fracture, Crampe/Courbature, Insomnie/Somnambulisme,
Vertige/Mal de mer, Coup de soleil/Brûlure, Piqûre/Morsure, Pansement/Bandage, Plâtre/Attelle, Béquilles/Fauteuil roulant, Seringue/Thermomètre, Vaccin/Prise de sang, Radio/Scanner, Médicament/Vitamine,
Sirop/Comprimé, Suppositoire/Thermomètre, Ordonnance/Arrêt maladie, Hôpital/Clinique, Pharmacie/Hôpital, Opération/Accouchement, Chirurgie esthétique/Botox, Massage/Acupuncture, Sauna/Hammam, Régime/Jeûne,
Végétarien/Végan, Gaucher/Ambidextre, Daltonien/Myope, Myope/Presbyte, Sourd/Muet, Jumeaux/Clones, Bébé/Nouveau-né, Grossesse/Digestion, Calvitie/Cheveux blancs, Chatouilles/Frissons,
Sourire/Rire, Clin d'œil/Grimace, Bisou/Câlin, Gifle/Fessée, Gifle/Coup de poing, Poignée de main/Tape dans le dos, Applaudissements/Standing ovation, Sifflement/Fredonnement, Murmure/Cri, Souffle/Soupir
`],
['ville', 'Lieux du quotidien', `
Restaurant/Fast-food, Bar/Boîte de nuit, Café/Bar, Boulangerie/Pâtisserie, Boucherie/Poissonnerie, Supermarché/Marché, Épicerie/Supérette, Centre commercial/Aéroport, Hôtel/Auberge de jeunesse, Camping/Hôtel,
Banque/Poste, Mairie/Préfecture, Commissariat/Prison, Tribunal/Commissariat, Église/Cathédrale, Mosquée/Synagogue, Cimetière/Église, Musée/Bibliothèque, Cinéma/Salle de concert, Théâtre/Opéra,
Piscine/Plage, Parc aquatique/Piscine, Patinoire/Piscine, Salle de sport/Stade, Parc/Jardin public, Aire de jeux/Cour de récréation, Forêt/Parc, Ferme/Zoo, Ranch/Ferme, Station de ski/Station balnéaire,
Coiffeur/Salon de beauté, Laverie/Pressing, Tabac/Kiosque, Librairie/Papeterie, Quincaillerie/Magasin de bricolage, Animalerie/Zoo, Fleuriste/Jardinerie, Bijouterie/Banque, Friperie/Brocante, Salle d'attente/File d'attente,
Appartement/Studio, Maison/Appartement, Villa/Château, Manoir/Château, Chalet/Cabane, Igloo/Tente, Tipi/Yourte, Immeuble/Gratte-ciel, HLM/Résidence universitaire, Colocation/Internat,
Maison de retraite/Hôpital, Orphelinat/Internat, Usine/Entrepôt, Chantier/Usine, Bureau/Coworking, Laboratoire/Hôpital, Caserne/Prison, Bunker/Cave, Égouts/Métro, Catacombes/Cimetière,
Pont/Viaduc, Pont/Tunnel, Rue/Avenue, Impasse/Ruelle, Trottoir/Piste cyclable, Passage piéton/Dos-d'âne, Banc/Abribus, Lampadaire/Feu tricolore, Fontaine/Statue, Boîte aux lettres/Poubelle,
Village/Hameau, Ville/Village, Banlieue/Campagne, Campagne/Montagne, Phare/Tour, Port/Plage, Croisière/Club de vacances, Plage nudiste/Sauna, Casino/Salle de jeux, Drive/Livraison à domicile
`],
['vie', 'Vie quotidienne et émotions', `
Amour/Amitié, Joie/Euphorie, Colère/Rage, Tristesse/Nostalgie, Peur/Stress, Jalousie/Envie, Honte/Gêne, Fierté/Orgueil, Timidité/Honte, Ennui/Solitude,
Courage/Folie, Chance/Destin, Hasard/Coïncidence, Mensonge/Secret, Secret/Rumeur, Vérité/Sincérité, Blague/Mensonge, Moquerie/Insulte, Dispute/Débat, Bagarre/Dispute,
Vengeance/Justice, Trahison/Infidélité, Promesse/Contrat, Excuse/Pardon, Compliment/Drague, Drague/Séduction, Premier baiser/Premier rendez-vous, Coup de foudre/Crush, Ex/Meilleur ami, Couple/Colocataires,
Célibataire/Divorcé, Polygamie/Infidélité, Belle-mère/Patron, Frère/Cousin, Sœur/Meilleure amie, Papa/Papi, Mamie/Tata, Grands-parents/Parents, Parrain/Oncle, Enfant unique/Jumeau,
Fils à papa/Héritier, Adolescent/Adulte, Bébé/Chiot, Crise d'adolescence/Crise de la quarantaine, Voisin bruyant/Colocataire sale, Invité/Squatteur, Inconnu/Ami imaginaire, Riche/Célèbre, Avare/Économe, Radin/Voleur,
Gourmand/Gourmet, Paresseux/Fatigué, Maladroit/Malchanceux, Bavard/Commère, Curieux/Indiscret, Hypocrite/Menteur, Têtu/Rancunier, Romantique/Collant, Optimiste/Naïf, Geek/Intello,
Hippie/Bobo, Hipster/Bobo, Gothique/Punk, Beauf/Plouc, Snob/Bourgeois, Fêtard/Alcoolique, Dormir/Méditer, Ronfler/Parler en dormant, Se réveiller en retard/Rater son train, Grasse matinée/Jour férié,
Prendre une douche/Se laver les dents, Faire la vaisselle/Faire la lessive, Passer l'aspirateur/Tondre la pelouse, Repasser/Plier le linge, Faire les courses/Faire du shopping, Cuisiner/Commander à manger, Déménager/Partir en vacances, Oublier ses clés/Perdre son téléphone, Se perdre/Être en retard, Pleurer/Éplucher un oignon,
Courir/Marcher, Sauter/Danser, Chanter/Siffler, Crier/Chanter, Nager/Flotter, Tomber/Glisser, Voler/Emprunter, Acheter/Louer, Casser/Réparer, Lancer/Attraper,
Pousser/Tirer, Manger/Grignoter, Boire/Avaler, Regarder/Espionner, Écouter/Entendre, Attendre/Patienter au téléphone, Vacances/Week-end, Dimanche/Lundi, Vendredi soir/Samedi soir, Petit-déjeuner/Brunch,
Goûter/Apéro, Déjeuner/Dîner, Pourboire/Aumône, Chèque/Billet, Pièce de monnaie/Jeton, Crédit/Loyer, Soldes/Black Friday, Gagner au loto/Toucher un héritage, Passeport/Visa, Testament/Assurance vie,
Rouge/Orange, Bleu/Violet, Rose/Violet, Jaune/Doré, Gris/Argenté, Noir/Bleu marine, Beige/Blanc, Turquoise/Vert, Bouton rouge/Sonnette d'alarme, Silence/Vide
`],
['crime', 'Police, danger et aventure', `
Pistolet/Fusil, Revolver/Pistolet à eau, Grenade/Bombe, Dynamite/Pétard, Couteau/Poignard, Tank/Hélicoptère de combat, Voleur/Pickpocket, Cambriolage/Braquage, Mafia/Gang, Otage/Prisonnier,
Kidnapping/Prise d'otages, Assassin/Tueur en série, Témoin/Suspect, Alibi/Excuse, Indice/Preuve, Empreintes/ADN, Menottes/Corde, Prison/Zoo, Évasion/Fugue, Bracelet électronique/Menottes,
Lampe de poche/Allumette, Espion/Agent infiltré, Agent secret/Détective, Undercover/Mister White, Code secret/Message codé, Passage secret/Tunnel, Carte au trésor/GPS, Pirate/Voleur, Naufrage/Crash d'avion, Île déserte/Désert,
Survivant/Aventurier, Explorateur/Aventurier, Gilet pare-balles/Armure, Gilet de sauvetage/Bouée, Parachute/Airbag, Extincteur/Lance à incendie, Alarme incendie/Réveil, Incendie/Explosion, Sables mouvants/Piège, Requin/Crocodile,
Duel/Match de boxe, Guerre/Bataille, Soldat/Mercenaire, Général/Capitaine, Sniper/Archer, Contrebande/Trafic, Faux billets/Billets de Monopoly, Rançon/Chantage, Détecteur de mensonges/Sérum de vérité, Garde à vue/Heure de colle,
Procès/Débat, Peine de mort/Prison à vie, Disparition/Kidnapping, Accident/Sabotage, Crash test/Accident, Course-poursuite/Cache-cache, Filature/Randonnée, Cagoule/Masque, Gang/Équipe, Complice/Partenaire
`],
['soiree', 'Soirée entre potes', `
Boîte de nuit/Soirée en appart, After/Before, Gueule de bois/Jet lag, Shot/Cocktail, Bière-pong/Ping-pong, Cigarette/Vapoteuse, Cigare/Pipe, Chicha/Vapoteuse, Cendrier/Poubelle, Videur/Gardien de musée,
Piste de danse/Scène, Boule à facettes/Stroboscope, Twerk/Zumba, Slow/Collé-serré, Karaoké/Douche, Selfie de groupe/Photo de classe, Vomir/Éternuer, Texto à son ex/Appel à son patron, Plan d'un soir/Coup de foudre, Râteau/Rupture,
Friendzone/Râteau, Strip-poker/Action ou vérité, Strip-tease/Danse du ventre, Préservatif/Ballon de baudruche, Pilule/Vitamine, Lingerie/Maillot de bain, Suçon/Bleu, Bisou sur la joue/Bisou sur la bouche, Capitaine de soirée/Chauffeur de taxi, Dernier métro/Uber de nuit,
Kebab de 3h du matin/Petit-déjeuner, Voisins en colère/Police, Nappe tachée/Verre cassé, Invité surprise/Livreur de pizza, Playlist/Radio, Costume trop petit/Déguisement raté, Danse gênante/Discours de mariage, Rire nerveux/Fou rire, Blague de tonton/Blague Carambar, Nouvel An raté/Anniversaire oublié,
Pendaison de crémaillère/Pot de départ, Festival/Camping, Bracelet de festival/Bracelet d'hôpital, Ticket de vestiaire/Ticket de caisse, Gobelet rouge/Verre en plastique, Cacahuètes/Olives, Pizza froide/Restes de la veille, Aspirine/Café, Lunettes de soleil le matin/Cernes, Sortir en semaine/Faire une nuit blanche
`]
];

function normWord(s) {
  return s
    .toLowerCase()
    .replace(/œ/g, 'oe')
    .replace(/æ/g, 'ae')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

const THEMES = WORD_SOURCE.map(([id, name]) => ({ id, name, count: 0 }));

const WORD_PAIRS = (() => {
  const seen = new Set();
  const out = [];
  WORD_SOURCE.forEach(([id, , text], t) => {
    text.split(',').forEach((chunk) => {
      const parts = chunk.split('/').map((w) => w.trim());
      if (parts.length !== 2 || !parts[0] || !parts[1]) return;
      const a = normWord(parts[0]);
      const b = normWord(parts[1]);
      const key = a < b ? a + '|' + b : b + '|' + a;
      if (a === b || seen.has(key)) return;
      seen.add(key);
      THEMES[t].count++;
      out.push({ key, theme: id, a: parts[0], b: parts[1] });
    });
  });
  return out;
})();
