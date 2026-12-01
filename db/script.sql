drop database if exists paginas_vento;
create database paginas_vento;
use paginas_vento;

create table livros(
    id int not null primary key auto_increment,
    titulo varchar (50) not null,
    autor varchar (50) not null,
    genero varchar (50) not null,
    imagem varchar (500) not null,
    preco decimal (10,2) not null,
    data_cadastro datetime default current_timestamp
);
describe livros;

insert into livros(titulo, autor, genero, imagem, preco) values
("Lord of Mysteries", "Yuan Ye", "Dark Fantasy", 'https://waltscomicshop.com/cdn/shop/files/lord-of-mysteries-vol-03-the-clown-part-3-light-novel-pre-order-1974511.jpg?v=1769766497&width=800', 35),
("JoJo's Bizarre Adventure", "Hirohiko Araki", "Ação", 'https://d14d9vp3wdof84.cloudfront.net/image/589816272436/image_jdblsn20cd1vt929ifqeksua5m/-S897-f.webp', 42),
("DanDaDan", "Yukinobu Tatsu", "Shōnen", 'https://m.media-amazon.com/images/I/81aZeKceJCL._AC_UF1000,1000_QL80_.jpg', 30);

select * from livros;
