ALTER TABLE public.homes
ADD COLUMN year_established integer,
ADD COLUMN deinstitutionalization_active boolean not null default true,
ADD COLUMN aggregate_supporter_count integer not null default 0,
ADD COLUMN latitude numeric,
ADD COLUMN longitude numeric,
ADD COLUMN cover_color text,
ADD COLUMN bank_name text,
ADD COLUMN bank_account_name text;
