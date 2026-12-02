CREATE DATABASE IF NOT EXISTS aetheria_db_b;
USE aetheria_db_b;

CREATE TABLE IF NOT EXISTS jogadores(
id INT AUTO_INCREMENT PRIMARY KEY,
nick VARCHAR(120) NOT NULL UNIQUE,
classe VARCHAR(30) NOT NULL,
level INT NOT NULL DEFAULT(1),
criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO jogadores (nick, classe, level) VALUES 
('Faker', 'Guerreiro', 50),
('Jukes', 'Mago', 99),
('Felipow', 'Paladino', 150)