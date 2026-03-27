# Portfolio Server + Admin

This project now supports:

- login page at `/admin/login`
- separate no-code edit page at `/admin/edit`
- separate monitoring page at `/admin/monitoring`
- server-side hardening headers (Helmet + compression)

## 1) Install

```bash
npm install
```

## 2) Configure

Copy `.env.example` values into your environment (or export directly):

- `ADMIN_USERNAME` (required)
- `ADMIN_PASSWORD` (required)
- `IP_SALT` (recommended)
- `PORT` (optional)

Example:

```bash
export ADMIN_USERNAME='admin'
export ADMIN_PASSWORD='your-strong-password'
export IP_SALT='your-random-salt'
```

## 3) Run

```bash
npm start
```

Open:

- site: `http://localhost:3000/`
- login: `http://localhost:3000/admin/login`
- edit: `http://localhost:3000/admin/edit`
- monitoring: `http://localhost:3000/admin/monitoring`

## Notes

- Analytics stores anonymous visitor IDs (hashed IP + salt), not raw IP addresses.
- Browser source cannot be made fully uninspectable; this setup adds practical hardening but not absolute protection.
