DROP POLICY IF EXISTS "Visitors can submit enquiries" ON public.contact_submissions;

REVOKE INSERT ON public.contact_submissions FROM anon;

COMMENT ON TABLE public.contact_submissions IS 'DEPRECATED: retained for historical contact enquiries; the static website now sends enquiries through its email form provider. No public writes.';