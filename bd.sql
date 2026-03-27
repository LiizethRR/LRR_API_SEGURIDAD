CREATE TABLE IF NOT EXISTS users(
    id SMALLINT NOT NULL PRIMARY KEY AUTO_INCEMENT,
    name VARCHAR(150)NOT NULL,
    lastname VARCHAR(400)
);

CREATE TABLE IF NOT EXISTS tasks(
    id SMALLINT NOT MULL PRIMARY KEY AUTO_INCEMENT,
    name VARCHAR(100) NOT NULL,
    description VARCHAR(250) NOT NULL,
    priority BOOLEAN,
    user_id SMALLINT NOT NULL,
    FOREIGN KEY user_id REFERENCES usrs(id)
);

INSERT INTO users(name, lastname) VALUES('Eric', 'Mendoza');
INSERT INTO users(name, lastname) VALUES('María', 'Flores');

INSERT INTO tasks(name, description, priority, user_is) VALUES('Tasks of marias', 'Descripcion', true, 1)