# Use a Data Access Layer

## Status

Accepted

## Context

In App Router apps it is easy to scatter database queries across Server Components
and Server Actions, making authorization inconsistent and data leaks likely.

## Decision

Route all database reads and writes through a Data Access Layer in
`src/server/dal/`. Every DAL function authenticates (and authorizes) before
querying and returns only safe data. DAL modules are `server-only`.

## Consequences

What improves: a single choke point for authorization, thinner Server Actions,
easier auditing, and a clear boundary that keeps DB code out of Client Components.

Tradeoffs: a little extra indirection; discipline is required to never bypass the
DAL with ad-hoc queries.

## Alternatives considered

- Query directly in Server Components/Actions — simpler, but authorization and
  data-exposure rules drift quickly.
- A full repository/service architecture — more structure than this size warrants.
