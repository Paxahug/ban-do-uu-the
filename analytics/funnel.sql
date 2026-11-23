-- Change is_qa to 1 when checking a local or production QA run.
SELECT
  quiz_version,
  offer_version,
  COALESCE(utm_source, '(direct)') AS source,
  COUNT(DISTINCT CASE WHEN event_name = 'landing_view' THEN session_id END) AS landing_sessions,
  COUNT(DISTINCT CASE WHEN event_name = 'quiz_start' THEN session_id END) AS started_sessions,
  COUNT(DISTINCT CASE WHEN event_name = 'quiz_start' THEN attempt_id END) AS started_attempts,
  COUNT(DISTINCT CASE WHEN event_name = 'quiz_complete' THEN attempt_id END) AS completed_attempts,
  COUNT(DISTINCT CASE WHEN event_name = 'result_view' THEN attempt_id END) AS result_attempts,
  COUNT(DISTINCT CASE WHEN event_name IN ('card_download', 'share_intent') THEN attempt_id END) AS card_attempts,
  COUNT(DISTINCT CASE WHEN event_name = 'offer_view' THEN attempt_id END) AS offer_attempts,
  COUNT(DISTINCT CASE WHEN event_name = 'offer_interest' THEN attempt_id END) AS interested_attempts
FROM beta_events
WHERE is_qa = 0
GROUP BY quiz_version, offer_version, source
ORDER BY quiz_version, offer_version, source;
