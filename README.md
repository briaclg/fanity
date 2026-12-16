# Fanity

Démonstration interactive de fidélisation pour Eventori. La maquette fonctionne sur des données de démonstration. Aucune connexion au système de billetterie du club.

Dans `app`, utiliser Node 22 puis lancer `npm ci --legacy-peer-deps` et `npm run dev`. La commande `npm run build` produit le site statique dans `app/dist`.

- `#fan/carte` ouvre la carte du supporter.
- `#fan/scan` simule le contrôle au stade.
- `#club/paliers` ouvre les règles du club.
- `#archi/schema` ouvre le schéma modifiable. Les modifications restent dans le navigateur.

La présentation est dans `deck/index.html` et `deck/deck.pdf`. Le modèle de données est dans `assets/data-model.excalidraw`. Les marques et visuels restent la propriété de leurs auteurs. Usage de démonstration privée.
