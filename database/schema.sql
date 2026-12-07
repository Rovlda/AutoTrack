-- Schema AutoTrack, Etapa 11
-- Rulează automat la prima pornire a containerului de MariaDB
-- (montat în /docker-entrypoint-initdb.d prin docker-compose.yml)
-- Tabele: users, sisteme (a doua tabelă) și interventii (entitatea).

-- Fără această linie, diacriticele se pot salva greșit
SET NAMES utf8mb4;

CREATE DATABASE IF NOT EXISTS autotrack
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;
USE autotrack;

DROP TABLE IF EXISTS interventii;
DROP TABLE IF EXISTS sisteme;
DROP TABLE IF EXISTS users;

CREATE TABLE users (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nume VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  parola_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE sisteme (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nume VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE interventii (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL,
  sistem_id INT UNSIGNED NULL,
  titlu VARCHAR(100) NOT NULL,
  efectuata BOOLEAN NOT NULL DEFAULT FALSE,
  tip ENUM('mecanica', 'electronica', 'estetica') NOT NULL DEFAULT 'mecanica',
  descriere VARCHAR(500) NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_interventii_user
    FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
  CONSTRAINT fk_interventii_sistem
    FOREIGN KEY (sistem_id) REFERENCES sisteme (id) ON DELETE SET NULL,
  INDEX idx_interventii_user (user_id)
);

-- Date inițiale
INSERT INTO sisteme (nume) VALUES ('Motor'), ('Transmisie'), ('Interior'), ('Exterior');

-- Utilizatori demo, parola pentru amândoi: parola123 (hash bcrypt, cost 10)
INSERT INTO users (id, nume, email, parola_hash) VALUES
  (1, 'Ana Demo', 'ana@autotrack.local',
   '$2b$10$vWSkjjk2LTmK5fUYStL.SuIeOwxZ6meRwvafql8mNcEoogtUz1LNa'),
  (2, 'Bogdan Demo', 'bogdan@autotrack.local',
   '$2b$10$vWSkjjk2LTmK5fUYStL.SuIeOwxZ6meRwvafql8mNcEoogtUz1LNa');

-- Elemente diferite pentru fiecare utilizator, ca separarea datelor să se vadă
INSERT INTO interventii (user_id, sistem_id, titlu, efectuata, tip, descriere) VALUES
  (1, 1, 'Segmentare bloc motor și reparație chiuloasă', TRUE, 'mecanica',
   'Intervenție asupra blocului motor și a chiuloasei.'),
  (1, 4, 'Instalare cameră marșarier', FALSE, 'electronica',
   'Montarea unei camere pentru vizibilitate în timpul manevrelor de mers înapoi.'),
  (1, 2, 'Schimb ulei cutie DSG', FALSE, 'mecanica',
   'Operație de mentenanță a cutiei de viteze DSG: schimbarea uleiului.'),
  (2, 4, 'Polish faruri și aplicare folie de protecție', FALSE, 'estetica',
   'Recondiționarea suprafeței farurilor prin polish și aplicarea unei folii de protecție.'),
  (2, NULL, 'Verificare generală înainte de ITP', FALSE, 'mecanica', NULL);
