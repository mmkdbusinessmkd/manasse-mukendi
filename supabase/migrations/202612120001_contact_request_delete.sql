begin;
-- The owner may erase a request, as the privacy page promises. Nobody else can.
grant delete on public.contact_requests to authenticated;
create policy inbox_delete on public.contact_requests for delete to authenticated
  using ((select public.is_admin()) and owner_id=(select auth.uid()));
commit;
