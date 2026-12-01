drop database if exists paginas_vento;
create database paginas_vento;
use paginas_vento;

create table livros(
    id int primary key auto_increment,
    titulo varchar (50) not null,
    autor varchar (50) not null,
    descricao varchar (100) not null,
    data_lancamento date,
    genero varchar (50) not null,
    imagem varchar (500) not null,
    quantidade int not null,  
    estado enum('Usado', 'Novo'),
    preco decimal (10,2) not null,
    data_cadastro datetime default current_timestamp
);
describe livros;

insert into livros(titulo, autor, descricao, data_lancamento, genero, imagem, quantidade, estado, preco) values
("Lord of Mysteries - Capítulo 3", "Yuan Ye", "Em um mundo steampunk de horror cósmico, um jovem reencarnado bebe poções para ganhar poderes ocultos enquanto finge ser uma divindade secreta.", "2020-01-21", "Dark Fantasy", 'https://waltscomicshop.com/cdn/shop/files/lord-of-mysteries-vol-03-the-clown-part-3-light-novel-pre-order-1974511.jpg?v=1769766497&width=800', 88, 'Novo', 35),
("JoJo's Bizarre Adventure Part 7 - Capítulo 1", "Hirohiko Araki", "Gerações da família Joestar enfrentam vilões sobrenaturais usando poderes espirituais chamados 'Stands' em batalhas estratégicas e cheias de estilo.", "2004-01-19", "Ação", 'https://d14d9vp3wdof84.cloudfront.net/image/589816272436/image_jdblsn20cd1vt929ifqeksua5m/-S897-f.webp', 67, 'Novo', 42),
("DanDaDan - Capítulo 1", "Yukinobu Tatsu", "Dois jovens céticos descobrem que alienígenas e fantasmas são reais e enfrentam batalhas bizarras para recuperar testículos perdidas.", "2021-04-06", "Shōnen", 'https://m.media-amazon.com/images/I/81aZeKceJCL._AC_UF1000,1000_QL80_.jpg', 50, 'Usado', 30);

select * from livros;