# Why I still reach for Make

Every few months I try to replace Make with something shinier, and every few
months I come back to it. A `Makefile` is a dependency graph you can read in
one screen, and `make test` works the same on every machine I touch.

## The one trick

Self-documenting targets. Add `## comment` after a target and a tiny help
rule prints them. That single pattern has survived every project I've started
this year.
