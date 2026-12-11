CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nume VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  parola_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS categorii (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nume VARCHAR(80) NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS produse (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  titlu VARCHAR(100) NOT NULL,
  departament VARCHAR(80) NOT NULL,
  inStoc BOOLEAN NOT NULL DEFAULT TRUE,
  categorie_id INT NULL,
  CONSTRAINT fk_produs_user
    FOREIGN KEY (user_id) REFERENCES users(id)
    ON DELETE CASCADE,
  CONSTRAINT fk_produs_categorie
    FOREIGN KEY (categorie_id) REFERENCES categorii(id)
    ON DELETE SET NULL
);

INSERT INTO users (id, nume, email, parola_hash) VALUES
  (1, 'Ana Demo', 'ana@zeedoshop.local', '$2b$10$HFA5AEE1YiIQ3gqqta6b9.yxY9arLAxWj9EVfMuje3PeDMuipcoEC'),
  (2, 'Bogdan Demo', 'bogdan@zeedoshop.local', '$2b$10$HFA5AEE1YiIQ3gqqta6b9.yxY9arLAxWj9EVfMuje3PeDMuipcoEC');

INSERT INTO categorii (nume) VALUES
  ('Fender'),
  ('Korg'),
  ('Audio-Technica'),
  ('Yamaha');

INSERT INTO produse (user_id, titlu, departament, inStoc, categorie_id) VALUES
  (1, 'Chitară Electrică Fender Stratocaster', 'Instrumente cu corzi', TRUE, 1),
  (1, 'Sintetizator Korg Minilogue XD', 'Clape și piane', TRUE, 2),
  (1, 'Căști Studio Audio-Technica ATH-M50x', 'Audio și studio', FALSE, 3),
  (2, 'Pian Digital Yamaha P-145', 'Clape și piane', TRUE, 4),
  (2, 'Microfon Studio Audio-Technica AT2020', 'Audio și studio', TRUE, 3);