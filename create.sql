create table plants (
  id serial primary key,
  common_name varchar(100) not null,
  scientific_name varchar(100) not null unique
)