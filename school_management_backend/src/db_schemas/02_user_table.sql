create table if not exists
    tb_users (
        user_id int generated always as identity primary key,
        user_name varchar(255) not null,
        user_email varchar(255) unique not null,
        user_password_hash varchar not null,
        user_role roles not null,
        user_is_active boolean default true,
        created_at timestamp default now() not null,
        updated_at timestamp  
    );

alter table tb_users
    alter column updated_at type timestamptz,
    alter column updated_at set default now(),
    alter column updated_at set not null;

alter table tb_users
    alter column created_at type timestamptz;

alter table tb_users
    alter column user_is_active set not null;