DROP DATABASE IF EXISTS ejercicio;
CREATE DATABASE ejercicio;

USE ejercicio;

CREATE TABLE  empleados (
    id_emp INT,
    nombre VARCHAR(50), 
    apellido VARCHAR(50),
    trabajo VARCHAR(100),
    edad INT,
    salario DECIMAL(10, 2),
    mail VARCHAR(120),
    PRIMARY KEY (id_emp)
);

INSERT INTO empleados (id_emp, nombre, apellido, trabajo, edad, salario, mail) VALUES
(1, 'Juan', 'Hagan', 'Programador Senior', 32, 120000, 'juan_hagan@bignet.com'),
(2, 'Gonzalo', 'Pillai', 'Programador Senior', 32, 110000, 'g_pillai@bignet.com'),
(3, 'Ana', 'Dharma', 'Desarrollador Web', 27, 90000, 'ana@bignet.com'),
(4, 'Maria', 'Anchor', 'Desarrollador Web', 26, 85000, 'mary@bignet.com'),
(5, 'Alfred', 'Fernandez', 'Programador', 31, 75000, 'af@bignet.com'),
(6, 'Juan', 'Aguero', 'Programador', 36, 85000, 'juan@bignet.com'),
(7, 'Eduardo', 'Sacan', 'Programador', 25, 85000, 'eddi@bignet.com'),
(8, 'Alejandro', 'Nanda', 'Programador', 32, 70000, 'alananda@bignet.com'),
(9, 'Hernan', 'Rosso', 'Especialista Multimedia', 33, 90000, 'hernanr@bignet.com'),
(10, 'Pablo', 'Simon', 'Especialista Multimedia', 43, 85000, 'ps@bignet.com'),
(11, 'Arturo', 'Hernandez', 'Especialista Multimedia', 32, 75000, 'arturo@bignet.com'),
(12, 'Jimena', 'Cazado', 'Diseñador Web', 32, 110000, 'jimena@bignet.com'),
(13, 'Roberto', 'Luis', 'Administrador de sistemas', 35, 100000, 'roberto@bignet.com'),
(14, 'Daniel', 'Gutierrez', 'Administrador de sistemas', 34, 9000000, 'daniel@bignet.com'),
(15, 'Miguel', 'Harper', 'Ejecutivo de ventas Senior', 36, 120000, 'miguel@bignet.com'),
(16, 'Monica', 'Sanchez', 'Ejecutivo de ventas', 30, 90000, 'monica@bignet.com'),
(17, 'Alicia', 'Simlai', 'Ejecutivo de ventas', 27, 70000, 'alicia@bignet.com'),
(18, 'Jose', 'Iriarte', 'Ejecutivo de ventas', 27, 72000, 'jose@bignet.com'),
(19, 'Sabrina', 'Allende', 'Gerente de Soporte tecnico', 32, 200000, 'sabrina@bignet.com'),
(20, 'Pedro', 'Campeon', 'Gerente de finanzas', 36, 220000, 'pedro@bignet.com'),
(21, 'Mariano', 'Dharma', 'Presidente', 28, 300000, 'mariano@bignet.com');

select nombre, trabajo
from empleados;

select nombre, edad
from empleados;

select nombre, edad
from empleados
where trabajo = 'Programador'
or trabajo = 'Programador Senior';

select nombre, edad
from empleados
where edad >= 30;

select apellido, mail
from empleados
where nombre = 'Juan';

select nombre
from empleados
where trabajo = 'Programador'
or trabajo = 'Desarrollador Web';

select id_emp, nombre, apellido, trabajo
from empleados
where id_emp between 15 and 20;

select nombre, apellido
from empleados
where trabajo = 'Programador' 
and salario < 80000;

select nombre, apellido
from empleados
where trabajo = 'Programador'
and salario between 75000 and 90000;

select nombre, apellido
from empleados
where apellido like 'S%';

select nombre, apellido
from empleados
where nombre like '%l';

INSERT INTO empleados (id_emp, nombre, apellido, trabajo, edad, salario, mail)
VALUES (22, 'Francisco', 'Perez', 'Programador', 26, 90000, 'francisco@bignet.com');

delete from empleados
where nombre = 'Hernan'
and apellido = 'Rosso';

update empleados
set salario = 90000
where nombre = 'Daniel'
and apellido = 'Gutierrez';