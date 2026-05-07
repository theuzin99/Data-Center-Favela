create table simulacoes (
id bigint generated always as identity primary key,
temperatura numeric,
servidores integer,
consumo numeric,
pue numeric,
created_at timestamp default now()
);
