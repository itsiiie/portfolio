# 🚀 Portfolio Backend | NestJS + Prisma + Supabase

Bienvenue sur l'API de mon portfolio. C'est un backend **lightweight**, robuste et performant, conçu pour centraliser et servir les données de mes projets, compétences et expériences.

---

## 🛠 Tech Stack

* **Framework :** [NestJS](https://nestjs.com/) (Node.js) - Architecture modulaire et scalable.
* **ORM :** [Prisma v7](https://www.prisma.io/) - Typage statique et requêtes sécurisées.
* **Database :** [PostgreSQL](https://www.postgresql.org/) hébergé sur [Supabase](https://supabase.com/).
* **Langage :** TypeScript.

## 🏗 Architecture & Connexion

Le projet utilise **Prisma v7** configuré avec un `driver adapter` (`@prisma/adapter-pg`). Cette configuration permet :
- Une gestion optimisée du pool de connexions via `pg`.
- Une meilleure résilience sur des environnements cloud/serverless.
- Un typage complet de la base de données généré automatiquement.

---

## 🚀 Installation & Lancement

### 1. Cloner le projet
```bash
git clone [https://github.com/ton-pseudo/portfolio-backend.git](https://github.com/ton-pseudo/portfolio-backend.git)
cd portfolio-backend