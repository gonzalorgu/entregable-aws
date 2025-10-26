drop table if exists profesores;

create table profesores(
  id bigint primary key generated always as identity not null,
  created_at timestamp default now() not null,
  nombre text not null,
  apellido text not null,
  email text not null,
  telefono text not null,
  direccion text not null,
  fecha_contrato date not null,
  edad integer not null,
  especialidad text not null
);