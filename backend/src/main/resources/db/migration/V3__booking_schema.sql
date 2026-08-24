create table office (
    id            bigserial primary key,
    name          varchar(64) not null,
    sort_order    integer not null default 0,
    aspect_width  integer not null default 4,
    aspect_height integer not null default 3
);

create table office_layout_element (
    id        bigserial primary key,
    office_id bigint not null references office (id) on delete cascade,
    type      varchar(16) not null,
    x         numeric(5, 2) not null,
    y         numeric(5, 2) not null,
    width     numeric(5, 2) not null,
    height    numeric(5, 2) not null,
    label     varchar(64),
    rotation  numeric(5, 2) not null default 0
);

create table desk (
    id                   bigserial primary key,
    office_id            bigint not null references office (id) on delete cascade,
    code                 varchar(16) not null,
    x                    numeric(5, 2) not null,
    y                    numeric(5, 2) not null,
    width                numeric(5, 2) not null,
    height               numeric(5, 2) not null,
    permanent_owner_name varchar(128),
    unique (office_id, code)
);

create table desk_booking (
    id           bigserial primary key,
    desk_id      bigint not null references desk (id) on delete cascade,
    user_id      bigint not null references app_user (id),
    booking_date date not null,
    guest_name   varchar(128),
    created_at   timestamptz not null default now(),
    unique (desk_id, booking_date)
);

create unique index uq_desk_booking_self_per_day
    on desk_booking (user_id, booking_date)
    where guest_name is null;

create index idx_desk_office on desk (office_id);
create index idx_office_layout_element_office on office_layout_element (office_id);
create index idx_desk_booking_date on desk_booking (booking_date);
