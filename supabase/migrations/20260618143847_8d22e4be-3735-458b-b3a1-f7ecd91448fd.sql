
-- 1) Restrict EXECUTE on has_role: revoke from public/anon, keep authenticated + service_role
REVOKE EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) FROM PUBLIC;
REVOKE EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) FROM anon;
GRANT EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) TO authenticated;
GRANT EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) TO service_role;

-- 2) Replace permissive INSERT policy on enquiries with validated check
DROP POLICY IF EXISTS "Anyone can submit an enquiry" ON public.enquiries;

CREATE POLICY "Anyone can submit a validated enquiry"
ON public.enquiries
FOR INSERT
TO anon, authenticated
WITH CHECK (
  char_length(btrim(name))  BETWEEN 1 AND 100
  AND char_length(btrim(email)) BETWEEN 3 AND 255
  AND email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$'
  AND char_length(btrim(phone)) BETWEEN 5 AND 30
  AND (notes IS NULL OR char_length(notes) <= 2000)
  AND status = 'new'
);
