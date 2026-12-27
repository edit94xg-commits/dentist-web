-- Dentist Web: tables, Row Level Security and the only two public write paths.
-- Run once in the Supabase SQL editor, or with `supabase db push`.

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text,
  role text not null default 'user' check (role in ('user', 'admin')),
  created_at timestamptz not null default now()
);

create table public.appointments (
  id uuid primary key default gen_random_uuid(),
  request_id uuid not null unique,
  clinic_type text not null check (clinic_type in
    ('premium-dental','family-dental','minimalist-dental','advanced-dental','emergency-dental')),
  patient_name text not null check (char_length(patient_name) between 2 and 80),
  phone text not null check (phone ~ '^\+?[0-9]{8,15}$'),
  email text not null check (char_length(email) <= 254 and email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  treatment text not null check (char_length(treatment) between 2 and 80),
  preferred_date date not null,
  preferred_time text not null check (preferred_time ~ '^([01][0-9]|2[0-3]):[0-5][0-9]$'),
  message text not null default '' check (char_length(message) <= 1000),
  status text not null default 'pending' check (status in ('pending','confirmed','cancelled')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.enquiries (
  id uuid primary key default gen_random_uuid(),
  request_id uuid not null unique,
  clinic_type text not null check (clinic_type in
    ('premium-dental','family-dental','minimalist-dental','advanced-dental','emergency-dental')),
  name text not null check (char_length(name) between 2 and 80),
  phone text not null check (phone ~ '^\+?[0-9]{8,15}$'),
  email text not null check (char_length(email) <= 254 and email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  message text not null check (char_length(message) between 5 and 1000),
  created_at timestamptz not null default now()
);

create index appointments_status_created_idx on public.appointments (status, created_at desc);
create index appointments_created_idx on public.appointments (created_at desc);
create index appointments_phone_idx on public.appointments (phone, created_at desc);
create index enquiries_created_idx on public.enquiries (created_at desc);
create index enquiries_phone_idx on public.enquiries (phone, created_at desc);

create function public.set_updated_at() returns trigger
language plpgsql set search_path = '' as $$
begin new.updated_at := now(); return new; end $$;

create trigger appointments_updated_at before update on public.appointments
for each row execute function public.set_updated_at();

create function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, email) values (new.id, new.email);
  return new;
end $$;

create trigger on_auth_user_created after insert on auth.users
for each row execute function public.handle_new_user();

create function public.is_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
$$;

-- Row Level Security. No policy exists for anonymous users, so they can read nothing.
alter table public.profiles enable row level security;
alter table public.appointments enable row level security;
alter table public.enquiries enable row level security;

revoke all on public.profiles, public.appointments, public.enquiries from anon, authenticated;
grant select on public.profiles, public.appointments, public.enquiries to authenticated;
-- Admins may change the status column only.
grant update (status) on public.appointments to authenticated;

create policy "read own profile" on public.profiles
  for select to authenticated using (id = (select auth.uid()));
create policy "admins read appointments" on public.appointments
  for select to authenticated using ((select public.is_admin()));
create policy "admins update appointment status" on public.appointments
  for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "admins read enquiries" on public.enquiries
  for select to authenticated using ((select public.is_admin()));

-- Public submissions. Limits live in the database so that calling Supabase
-- directly with the public key cannot skip them.
create function public.submit_appointment(
  p_request_id uuid, p_clinic_type text, p_patient_name text, p_phone text, p_email text,
  p_treatment text, p_preferred_date date, p_preferred_time text, p_message text
) returns text
language plpgsql security definer set search_path = '' as $$
declare today date := (now() at time zone 'Asia/Kolkata')::date;
begin
  perform pg_advisory_xact_lock(hashtext('submit_appointment'));
  if exists (select 1 from public.appointments where request_id = p_request_id) then
    return 'ok'; -- retry of a request that was already saved
  end if;
  if p_preferred_date is null or p_preferred_date < today or p_preferred_date > today + 180 then
    return 'invalid_date';
  end if;
  if exists (select 1 from public.appointments where clinic_type = p_clinic_type and phone = p_phone
             and preferred_date = p_preferred_date and preferred_time = p_preferred_time
             and status <> 'cancelled') then
    return 'duplicate';
  end if;
  if (select count(*) from public.appointments
      where phone = p_phone and created_at > now() - interval '1 hour') >= 3
     or (select count(*) from public.appointments
         where created_at > now() - interval '10 minutes') >= 60 then
    return 'rate_limited';
  end if;
  insert into public.appointments (request_id, clinic_type, patient_name, phone, email,
    treatment, preferred_date, preferred_time, message)
  values (p_request_id, p_clinic_type, trim(p_patient_name), p_phone, lower(trim(p_email)),
    trim(p_treatment), p_preferred_date, p_preferred_time, coalesce(trim(p_message), ''));
  return 'ok';
end $$;

create function public.submit_enquiry(
  p_request_id uuid, p_clinic_type text, p_name text, p_phone text, p_email text, p_message text
) returns text
language plpgsql security definer set search_path = '' as $$
begin
  perform pg_advisory_xact_lock(hashtext('submit_enquiry'));
  if exists (select 1 from public.enquiries where request_id = p_request_id) then
    return 'ok';
  end if;
  if (select count(*) from public.enquiries
      where phone = p_phone and created_at > now() - interval '1 hour') >= 3
     or (select count(*) from public.enquiries
         where created_at > now() - interval '10 minutes') >= 60 then
    return 'rate_limited';
  end if;
  insert into public.enquiries (request_id, clinic_type, name, phone, email, message)
  values (p_request_id, p_clinic_type, trim(p_name), p_phone, lower(trim(p_email)), trim(p_message));
  return 'ok';
end $$;

revoke execute on function public.submit_appointment(uuid,text,text,text,text,text,date,text,text) from public;
revoke execute on function public.submit_enquiry(uuid,text,text,text,text,text) from public;
revoke execute on function public.handle_new_user() from public, anon, authenticated;
revoke execute on function public.is_admin() from public, anon;
grant execute on function public.submit_appointment(uuid,text,text,text,text,text,date,text,text) to anon, authenticated;
grant execute on function public.submit_enquiry(uuid,text,text,text,text,text) to anon, authenticated;
grant execute on function public.is_admin() to authenticated;
