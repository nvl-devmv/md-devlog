# Caching, and the two hard things

Spent a day chasing a bug that was, of course, a stale cache. The classic joke
is real: naming things and cache invalidation. I now write the invalidation
path *first*, before I add the cache at all. If I can't describe when an entry
becomes wrong, I'm not ready to cache it.
