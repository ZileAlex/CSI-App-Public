create table guest_account (
    id            bigserial primary key,
    login         varchar(64) not null,
    password_hash varchar(128) not null,
    created_at    timestamptz not null default now(),
    constraint uq_guest_account_login unique (login)
);

alter table app_user
    alter column telegram_id drop not null;

alter table app_user
    add column guest_account_id bigint unique references guest_account (id);

alter table app_user
    add constraint chk_app_user_identity
        check (
            (telegram_id is not null and guest_account_id is null)
            or (telegram_id is null and guest_account_id is not null)
        );
