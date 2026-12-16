-- BINGO: track which letters were newly earned in the latest stats upload (shown red until the next upload)
alter table bingo_squares add column if not exists new_squares text[] not null default '{}';
alter table bingo_squares add column if not exists new_squares_date date;
