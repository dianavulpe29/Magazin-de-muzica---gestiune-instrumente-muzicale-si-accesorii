CREATE TABLE IF NOT EXISTS categorii (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nume VARCHAR(80) NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS produse (
  id INT AUTO_INCREMENT PRIMARY KEY,
  titlu VARCHAR(100) NOT NULL,
  departament VARCHAR(80) NOT NULL,
  inStoc BOOLEAN NOT NULL DEFAULT TRUE,
  categorie_id INT NULL,
  CONSTRAINT fk_produs_categorie
    FOREIGN KEY (categorie_id) REFERENCES categorii(id)
    ON DELETE SET NULL
);

INSERT INTO categorii (nume) VALUES
  ('Fender'),
  ('Korg'),
  ('Audio-Technica'),
  ('Yamaha');

INSERT INTO produse (titlu, departament, inStoc, categorie_id) VALUES
  ('Chitară Electrică Fender Stratocaster', 'Instrumente cu corzi', TRUE, 1),
  ('Sintetizator Korg Minilogue XD', 'Clape și piane', TRUE, 2),
  ('Căști Studio Audio-Technica ATH-M50x', 'Audio și studio', FALSE, 3);