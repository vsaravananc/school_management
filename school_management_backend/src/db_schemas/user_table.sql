create table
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