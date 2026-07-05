## Goal
Create a working admin login for `kawadelalit@gmail.com` so you can access the admin panel for testing.

## Steps

1. **Create the auth user** via a Supabase migration using `auth.admin` / direct insert into `auth.users` with an encrypted password. Email will be auto-confirmed so you can log in immediately without email verification.
   - Email: `kawadelalit@gmail.com`
   - Password: `Admin@12345` (you can change after first login)

2. **Assign admin role** by inserting a row into `public.user_roles`:
   ```sql
   INSERT INTO public.user_roles (user_id, role)
   VALUES ('<new-user-id>', 'admin');
   ```

3. **Verify** by navigating to `/admin/login` and signing in with the credentials above.

## Credentials (after plan runs)
- **Email:** kawadelalit@gmail.com
- **Password:** Admin@12345

## Notes
- This is a single migration — no app code changes needed.
- After login, change the password from the admin panel (or I can add a change-password screen later).
- If you want a different password, tell me before approving.
