# Planning Pro Carrelage

## Description

Planning Pro Carrelage est une application de bureau développée avec Electron, Angular et Prisma permettant de gérer l'activité d'une entreprise de carrelage.

L'application permet :

* La gestion des clients
* La gestion des employés
* La gestion des services
* La gestion des rendez-vous
* La gestion des chantiers
* La gestion des devis
* La gestion des tâches
* Le suivi de statistiques via un tableau de bord

Toutes les données sont stockées localement dans une base de données SQLite.

---

# Technologies utilisées

## Frontend

* Angular
* TypeScript
* Signals
* Computed Signals
* Reactive Forms
* Angular Router

## Backend

* Electron
* Node.js
* Prisma ORM

## Base de données

* SQLite

---

# Architecture du projet

L'application respecte l'architecture Electron vue au cours.

```text
Angular (Renderer)
↓
Preload
↓
IPC
↓
Main Process Electron
↓
Prisma
↓
SQLite
```

## Renderer

Le renderer contient l'interface utilisateur développée avec Angular.

## Preload

Le preload agit comme une couche de sécurité entre Angular et Electron grâce à `contextBridge`.

## Main Process

Le main process gère les communications IPC et les opérations sur la base de données.

## Prisma

Prisma est utilisé comme ORM afin de manipuler la base SQLite sans écrire directement du SQL.

---

# Fonctionnalités

## Clients

* Ajouter un client
* Modifier un client
* Supprimer un client
* Consulter son historique

## Employés

* Ajouter un employé
* Supprimer un employé
* Consulter son historique

## Services

* Ajouter un service
* Supprimer un service
* Gestion du prix et de la surface estimée

## Rendez-vous

* Créer un rendez-vous
* Associer un client
* Associer un employé
* Associer plusieurs services

## Chantiers

* Ajouter un chantier
* Suivre son statut
* Associer un client

## Devis

* Ajouter un devis
* Associer un client
* Associer un chantier

## Tâches

* Ajouter une tâche
* Associer un employé
* Associer un chantier
* Suivre l'avancement

## Dashboard

* Nombre de clients
* Nombre de rendez-vous
* Nombre de chantiers
* Nombre de devis
* Nombre de tâches ouvertes
* Activité totale

---

# Installation

Installer les dépendances :

```bash
npm install
```

---

# Génération des données de démonstration

Le projet contient un script de seed permettant de générer automatiquement des données de test.

Exécuter :

```bash
npm run prisma:seed
```

Le script génère automatiquement :

* Des clients
* Des employés
* Des services
* Des rendez-vous
* Des chantiers
* Des devis
* Des tâches

---

# Lancement du projet

Lancer l'application :

```bash
npm run start
```

---

# Scripts disponibles

```bash
npm run start
```

Lance l'application Electron.

```bash
npm run build:angular
```

Compile l'application Angular.

```bash
npm run prisma:seed
```

Génère les données de démonstration.

---

# Modélisation de la base de données

Le projet utilise Prisma avec SQLite.

Le schéma Prisma est disponible dans :

```text
prisma/schema.prisma
```

Relations principales :

* Client → RendezVous (1:N)
* Client → Chantier (1:N)
* Client → Devis (1:N)
* Employe → RendezVous (1:N)
* Employe → Tache (1:N)
* Chantier → Tache (1:N)
* Chantier → Devis (1:N)
* RendezVous ↔ Service (N:M via RendezVousService)

Le projet utilise également :

* Clés primaires auto-incrémentées
* Clés étrangères
* Relations Prisma
* ON DELETE Cascade
* ON DELETE Restrict
* ON DELETE SetNull
* Agrégats pour le dashboard

---

## Schéma de la base de données

Le schéma de la base de données est disponible dans :

docs/schema-bdd-planning-pro-carrelage.png

# Auteur

Gasparino Neri

Projet réalisé dans le cadre du cours de Projet de Développement SGBD.
