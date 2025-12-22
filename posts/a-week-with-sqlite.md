# A week with only SQLite

I gave myself a rule for a side project: no Postgres, no Redis, no queue — just
SQLite until it hurts. It did not hurt. WAL mode plus a single writer got me
further than I expected.

## Where it strained

Concurrent writes. The moment I wanted two processes writing, I felt the walls.
But for a single-process app it was liberating to have the whole database be one
file I could copy.
