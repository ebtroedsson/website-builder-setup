#!/bin/sh
set -e

# Applies committed migrations to whatever DATABASE_URL points at — safe to
# run on every container start, it's a no-op once the schema is current.
npx prisma migrate deploy

exec "$@"
