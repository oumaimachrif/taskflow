-- TaskFlow — init complet (schema + seed)
-- Exécuté automatiquement par PostgreSQL au premier démarrage du container

\i /docker-entrypoint-initdb.d/schema.sql
\i /docker-entrypoint-initdb.d/seed.sql
