create table app_user (
    id            bigserial primary key,
    telegram_id   bigint not null unique,
    display_name  varchar(128) not null,
    status        varchar(64),
    created_at    timestamptz not null default now()
);

create table role (
    id         bigserial primary key,
    name       varchar(64) not null unique,
    sort_order integer not null default 0
);

create table card_set (
    id   bigserial primary key,
    name varchar(64) not null unique
);

create table card_value (
    id             bigserial primary key,
    card_set_id    bigint not null references card_set (id) on delete cascade,
    value          varchar(16) not null,
    numeric_weight double precision,
    sort_order     integer not null default 0
);

create table room (
    id            bigserial primary key,
    name          varchar(64) not null,
    code          varchar(16) not null unique,
    password_hash varchar(128) not null,
    creator_user_id bigint not null references app_user (id),
    card_set_id   bigint not null references card_set (id),
    current_round integer not null default 1,
    revealed      boolean not null default false,
    empty_since   timestamptz,
    created_at    timestamptz not null default now()
);

create table room_allowed_role (
    room_id bigint not null references room (id) on delete cascade,
    role_id bigint not null references role (id),
    primary key (room_id, role_id)
);

create table room_participant (
    id         bigserial primary key,
    room_id    bigint not null references room (id) on delete cascade,
    user_id    bigint not null references app_user (id),
    role_id    bigint not null references role (id),
    connected  boolean not null default true,
    joined_at  timestamptz not null default now(),
    unique (room_id, user_id)
);

create table vote (
    id             bigserial primary key,
    participant_id bigint not null references room_participant (id) on delete cascade,
    card_value_id  bigint not null references card_value (id),
    round_number   integer not null,
    voted_at       timestamptz not null default now(),
    unique (participant_id, round_number)
);

create index idx_room_participant_room on room_participant (room_id);
create index idx_vote_participant on vote (participant_id);
create index idx_room_empty_since on room (empty_since);

