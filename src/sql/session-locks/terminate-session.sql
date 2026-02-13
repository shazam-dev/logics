-- Once you have the pid of the session you want to terminate, you can use the following command to terminate it:

SELECT pg_terminate_backend(<pid>);

-- That immediately releases the lock (it rolls back that session’s open transaction).

-- If you want a softer attempt first:

SELECT pg_cancel_backend(<pid>);
