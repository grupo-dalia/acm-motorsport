---
title: "Starlink Mini en 12V : quel chargeur et combien d'heures sur batterie"
summary: "Consommation réelle (16-21 W mesurés sur notre voiture), quels chargeurs USB-C marchent, la ligne 12V avec fusible et l'autonomie sur batterie. Chiffres à l'appui."
seoTitle: "Starlink Mini en 12V : chargeur, conso et autonomie"
seoDescription: "Brancher Starlink Mini en 12V dans une voiture ou un van : consommation réelle (16-21 W), adaptateur allume-cigare, fusible et autonomie sur batterie."
date: 2026-11-13
updated: 2026-12-12
image: "/media/taller-lampara-itv.jpg"
imageAlt: "Andrés travaillant dans le compartiment moteur du Pajero à l'atelier"
category: overland
kind: guide
translationOf: como-alimentar-starlink-mini-12v-coche
tags: [starlink, starlink mini, 12v, consommation, batterie, van]
faq:
  - q: "Combien consomme Starlink Mini ?"
    a: "Starlink annonce 25 à 40 W en moyenne. Nous avons mesuré 16 W sur la voiture et 21 W dans un champ. Pour les batteries, compte 30 W."
  - q: "Marche-t-il avec n'importe quel chargeur USB-C ?"
    a: "Non. Il faut de l'USB-C Power Delivery 100 W (20 V / 5 A) ; en dessous de 65 W, il ne fonctionne pas."
  - q: "Combien de temps sur une batterie ?"
    a: "À 30 W de moyenne, 8 heures font environ 240 Wh, soit 20 Ah en 12 V. Une station d'énergie de 500 Wh tient une longue journée."
---

L'antenne, c'est ce qu'on voit, mais ce qui pose le plus de problèmes avec un Starlink Mini en voiture, c'est **l'alimentation** : chargeurs trop faibles, câbles qui chauffent et batterie de démarrage vide au réveil.

## Ce que demande Starlink Mini

| Donnée | Valeur |
|---|---|
| Entrée courant continu | 12-48 V, 60 W |
| USB-C Power Delivery | 100 W (20 V / 5 A) recommandé |
| Minimum USB-C qui marche | 65 W (en dessous, pas de démarrage) |
| Conso moyenne | 25-40 W |
| Conso au repos | environ 15 W |

Nous avons mesuré dans l'appli **16 W** sur le toit du Pajero à l'arrêt et **21 W** dans un champ. Pour dimensionner les batteries, on garde **30 W**. Sur l'allume-cigare, on utilise l'**adaptateur officiel allume-cigare vers USB-C** de Starlink.

## Option 1 : ligne 12V directe (la meilleure en fixe)

1. **Fusible près de la batterie.** 60 W en 12 V font 5 A ; un fusible de 7,5 à 10 A protège le câble.
2. **Section suffisante.** Pour quelques mètres, 1,5 mm² suffit. Sur un long trajet, plus gros.
3. **Interrupteur ou relais** pour couper sans vider la batterie.
4. **Connexions propres et fixées :** sur piste, ce qui pend finit par frotter.

## Option 2 : USB-C 100 W (la rapide)

Chargeur allume-cigare ou batterie externe en **USB-C PD 100 W** et le câble officiel. Un chargeur de 30 ou 45 W **ne suffit pas**, et le câble doit aussi être 100 W (5 A).

## Option 3 : batterie ou station d'énergie (au bivouac)

| Usage | Énergie | En 12 V |
|---|---|---|
| 1 heure | 30 Wh | 2,5 Ah |
| 8 heures | 240 Wh | 20 Ah |
| 24 heures | 720 Wh | 60 Ah |

Ajoute 10-20 % de pertes. Pour plusieurs jours sans démarrer, batterie auxiliaire et, si possible, panneau solaire.

## Erreurs classiques

- **Chargeur USB-C trop faible :** l'antenne redémarre ou ne s'allume pas.
- **Pas de fusible dédié.**
- **Câble trop fin sur une grande longueur.**
- **La laisser allumée toute la nuit** sur la batterie de démarrage.

Suite : [installer Starlink Mini sur une voiture](/fr/news/installer-starlink-mini-voiture).

{{affiliate:starlink}}
