# Portfolio Backend API

## 🇬🇧 Overview

A lightweight, secure, and scalable **REST API** built with **NestJS** to manage personal portfolio data.  
This backend powers a personal portfolio by exposing structured and well-documented endpoints for projects, experiences, skills, and academic background.

Designed with **clean architecture**, **security best practices**, and **production readiness** in mind.

---

## 🇫🇷 Présentation

Une **API REST légère, sécurisée et scalable** développée avec **NestJS**, destinée à gérer les données d’un portfolio personnel.  
Elle fournit des endpoints clairs et documentés pour les projets, expériences, compétences et cursus académique.

Pensée avec une **architecture propre**, des **bonnes pratiques de sécurité** et prête pour la **mise en production**.

---

## 🚀 Features / Fonctionnalités

- CRUD complet :
  - Projets
  - Expériences professionnelles
  - Compétences
  - Cursus académique
- API REST
- Pagination des données
- Authentification avec JWT
- Validation des données via DTO
- Hashage sécurisé des mots de passe
- CORS activé
- Logs applicatifs
- Documentation automatique avec Swagger

---

## 🛠️ Tech Stack

### Backend
- **NestJS**
- **Node.js**

### Database
- **PostgreSQL**

### ORM
- **Prisma**

### Security
- JWT Authentication
- Password hashing
- DTO validation
- CORS

---

## 📁 Project Structure

```bash
src/
├── auth/
├── projects/
├── experiences/
├── skills/
├── cursus/
├── common/
│   ├── guards/
│   └── filters/
├── prisma/
└── main.ts

## Environment variables

Create a `.env` file based on `.env.example`:

```bash
cp .env.example .env
