-- Borra duplicados dejando el de menor id
DELETE FROM services a
USING services b
WHERE a.url = b.url AND a.id > b.id;

ALTER TABLE services ADD CONSTRAINT services_url_key UNIQUE (url);