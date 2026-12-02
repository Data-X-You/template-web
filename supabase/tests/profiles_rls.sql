-- Access-rule test for public.profiles. Creates two throwaway users, checks
-- who can see and change what, then undoes everything by raising at the end.
--
--   supabase db query --linked -f supabase/tests/profiles_rls.sql
--   psql postgresql://postgres:postgres@127.0.0.1:54322/postgres -f supabase/tests/profiles_rls.sql
--
-- Success ends with the error "PROFILES RLS TEST PASSED". Any other error is a
-- failed check. Copy this file for each new table.

do $$
declare
  a uuid := gen_random_uuid();
  b uuid := gen_random_uuid();
  n int;
begin
  insert into auth.users (id, email, raw_user_meta_data) values
    (a, 'rls-a-' || a || '@example.test', '{"display_name":"Ada"}'),
    (b, 'rls-b-' || b || '@example.test', '{}');

  assert (select count(*) from public.profiles where id in (a, b)) = 2,
    'sign-up should create a profile for each user';
  assert (select display_name from public.profiles where id = a) = 'Ada',
    'display name should come from the sign-up metadata';

  -- Signed out: no access at all.
  set local role anon;
  begin
    perform 1 from public.profiles;
    raise exception 'anon must not be able to read profiles';
  exception when insufficient_privilege then null;
  end;

  -- Signed in as A.
  set local role authenticated;
  perform set_config('request.jwt.claims', json_build_object('sub', a, 'role', 'authenticated')::text, true);

  assert (select count(*) from public.profiles) = 1, 'A should see only their own profile';

  update public.profiles set display_name = 'Ada L' where id = a;
  assert (select display_name from public.profiles where id = a) = 'Ada L', 'A should be able to rename themselves';

  update public.profiles set display_name = 'Changed by A' where id = b;
  get diagnostics n = row_count;
  assert n = 0, 'A must not be able to change B';

  begin
    update public.profiles set created_at = now() where id = a;
    raise exception 'A must not be able to change created_at';
  exception when insufficient_privilege then null;
  end;

  begin
    insert into public.profiles (id) values (gen_random_uuid());
    raise exception 'A must not be able to insert profiles';
  exception when insufficient_privilege then null;
  end;

  begin
    delete from public.profiles where id = a;
    raise exception 'A must not be able to delete profiles';
  exception when insufficient_privilege then null;
  end;

  reset role;
  raise exception 'PROFILES RLS TEST PASSED';
end;
$$;
