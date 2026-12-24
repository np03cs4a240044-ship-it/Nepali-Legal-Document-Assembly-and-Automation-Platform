# Nepal Legal Document Assembly and Automation Platform

React + Vite (client), Node + Express (server), PostgreSQL (database), Python (classifier, later).

## 1. Run it
Install Node.js 22 (LTS), Docker Desktop and Git. Then, in this folder:

    cp .env.example .env        # Windows PowerShell: copy .env.example .env
    npm install
    npm run db:up
    npm run db:migrate
    npm run dev:server          # terminal 1
    npm run dev:client          # terminal 2

Open http://localhost:5173. You should see the three document types.

If port 5432 is already in use (a local PostgreSQL), change the port in
docker-compose.yml to "5433:5432" and use 5433 in .env.

## 2. GitHub
Create an empty repository on github.com named `nepal-legal-docs` (no README), then:

    git init -b main
    git add .
    git commit -m "Initial project setup"
    git remote add origin https://github.com/YOUR-USERNAME/nepal-legal-docs.git
    git push -u origin main

`.env` is ignored by Git, so your secrets are not uploaded.

## 3. Jira
1. Sign up at atlassian.com (free plan) and create a Scrum project, key `NLD`.
2. As site admin: Settings > System > External system import > CSV.
3. Upload `docs/jira-backlog.csv` and choose your project.
4. Map Issue ID, Parent, Issue Type, Summary, Status and Labels to the fields of the same name
   (Issue ID may be called Work item ID). Tick value mapping for Status and check Done maps to Done.
5. Create a sprint and add the "Project setup" stories.

Jira renames these screens from time to time, so the labels may differ slightly.
Start commit messages with the issue key (for example `NLD-5 add login`).
