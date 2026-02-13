SELECT
  a.pid,
  a.usename,
  a.application_name,
  a.client_addr,
  a.state,
  now() - a.xact_start AS xact_age,
  a.query
FROM pg_stat_activity a
WHERE a.xact_start IS NOT NULL
ORDER BY a.xact_start;