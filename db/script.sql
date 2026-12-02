drop database if exists paginas_vento;
create database paginas_vento;
use paginas_vento;

CREATE TABLE livros (
    id INT PRIMARY KEY AUTO_INCREMENT,
    titulo VARCHAR(50) NOT NULL,
    autor VARCHAR(50) NOT NULL,
    descricao VARCHAR(100) NOT NULL,
    data_lancamento DATE,
    genero VARCHAR(50) NOT NULL,
    imagem VARCHAR(500) NOT NULL,
    quantidade INT NOT NULL,
    estado ENUM('usado', 'novo'),
    preco DECIMAL(10,2) NOT NULL,
    data_cadastro DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE admin (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(50) NOT NULL,
    email VARCHAR(50) NOT NULL UNIQUE,
    senha VARCHAR(255) NOT NULL
);

describe livros;

insert into livros(titulo, autor, descricao, data_lancamento, genero, imagem, quantidade, estado, preco) values
("Lord of Mysteries - Capítulo 3", "Yuan Ye", "Em um mundo steampunk de horror cósmico, um jovem reencarnado bebe poções para ganhar poderes ocultos enquanto finge ser uma divindade secreta.", "2020-01-21", "Dark Fantasy", 'https://waltscomicshop.com/cdn/shop/files/lord-of-mysteries-vol-03-the-clown-part-3-light-novel-pre-order-1974511.jpg?v=1769766497&width=800', 88, 'novo', 35),
("JoJo's Bizarre Adventure Part 7 - Capítulo 1", "Hirohiko Araki", "Gerações da família Joestar enfrentam vilões sobrenaturais usando poderes espirituais chamados 'Stands' em batalhas estratégicas e cheias de estilo.", "2004-01-19", "Ação", 'https://d14d9vp3wdof84.cloudfront.net/image/589816272436/image_jdblsn20cd1vt929ifqeksua5m/-S897-f.webp', 67, 'novo', 42),
("DanDaDan - Capítulo 1", "Yukinobu Tatsu", "Dois jovens céticos descobrem que alienígenas e fantasmas são reais e enfrentam batalhas bizarras para recuperar testículos perdidos enquanto é formado um romance.", "2021-04-06", "Shōnen", 'https://m.media-amazon.com/images/I/81aZeKceJCL._AC_UF1000,1000_QL80_.jpg', 50, 'usado', 30),
("Fragrant Flower Blooms With Dignity - Capítulo 1", "Saka Mikami", "Um garoto intimidador de uma escola problemática e uma garota gentil de um colégio de elite constroem um romance doce na confeitaria da família dele, desafiando a rivalidade entre seus mundos.", "2021-10-20", "Romance", 'https://m.media-amazon.com/images/I/711ocyB3bbL.jpg', 20, 'novo', 40);

insert into admin(nome, email, senha) values
("Matheus", "matheus@gmail.com", "senha123"),
("João", "joao@gmail.com", "senha456"),
("Maria", "maria@gmail.com", "senha789");

select * from livros;