-- TaskFlow - Seed data
-- Passwords: member123 (member), admin123 (admin)

INSERT INTO users (email, password, name, role) VALUES
  ('alice@taskflow.io', '$2b$04$D5iiY4ILexwEL0JOHurSb.t8khKDr0FFjlYghlLbPMzPccIrmo8yi', 'Alice Dupont', 'member'),
  ('admin@taskflow.io', '$2b$04$5zub/wmuXMZ5XBakSDb/ruv0NYsclNtbZIxdxMjTpFXWsgI2JFgrW', 'Bob Admin',   'admin')
ON CONFLICT DO NOTHING;

INSERT INTO projects (name, description, owner_id) VALUES
  ('Projet Alpha', 'Refonte du site vitrine', 1),
  ('Projet Beta',  'Migration base de donnÃ©es', 2)
ON CONFLICT DO NOTHING;

INSERT INTO project_members (project_id, user_id) VALUES
  (1, 1), (1, 2), (2, 2)
ON CONFLICT DO NOTHING;

INSERT INTO tasks (title, description, status, project_id, assigned_to, created_by) VALUES
  ('Maquettes UI',          'CrÃ©er les wireframes', 'todo',        1, 1, 1),
  ('IntÃ©gration CSS',       'IntÃ©grer les maquettes validÃ©es', 'in_progress', 1, 1, 1),
  ('Audit sÃ©curitÃ©',        'VÃ©rifier les endpoints sensibles', 'todo', 1, 2, 2),
  ('Backup PostgreSQL',     'Automatiser les sauvegardes', 'done',  2, 2, 2),
  ('Optimisation requÃªtes', 'Ajouter des index manquants', 'todo',  2, 1, 2)
ON CONFLICT DO NOTHING;
