-- Do not grant administrator privileges to the first public signup.
-- Existing admin role rows are preserved; new accounts receive only 'user'.
-- Promote a trusted administrator manually after verifying the account owner.

CREATE OR REPLACE FUNCTION public.handle_new_user_role()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.user_roles (user_id, role)
  VALUES (NEW.id, 'user');
  RETURN NEW;
END;
$$;

-- Manual promotion example (run only as a trusted database administrator):
-- INSERT INTO public.user_roles (user_id, role)
-- SELECT id, 'admin'::public.app_role
-- FROM auth.users
-- WHERE lower(email) = lower('trusted-admin@example.com')
-- ON CONFLICT (user_id, role) DO NOTHING;
