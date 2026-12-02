-- Let signed-in people use the table. Row level security (in the previous
-- migration) still decides which rows they can see and change.
grant select, insert, update, delete on public.todos to authenticated;
