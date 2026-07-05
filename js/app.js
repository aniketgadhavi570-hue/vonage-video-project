// replace these values with those generated in your Video API account
var applicationId = "15f149b1-7e0e-4095-8074-90e447cdab03";
var sessionId = "1_MX4xNWYxNDliMS03ZTBlLTQwOTUtODA3NC05MGU0NDdjZGFiMDN-fjE3ODMyNDgzMzA2MDJ-WGxFNHFxbnhtMHJvb0NldXZhU1RLMVJvfn5-";
var token = "eyJhbGciOiJSUzI1NiIsImprdSI6Imh0dHBzOi8vYW51YmlzLWNlcnRzLWMxLXVzZTEucHJvZC52MS52b25hZ2VuZXR3b3Jrcy5uZXQvandrcyIsImtpZCI6IkNOPVZvbmFnZSAxdmFwaWd3IEludGVybmFsIENBOjozMzQ0MDk1NTc1OTk5MTA1NzQ1MTM0NjIzNjc2NTk4MjA5MjYzMDQiLCJ0eXAiOiJKV1QiLCJ4NXUiOiJodHRwczovL2FudWJpcy1jZXJ0cy1jMS11c2UxLnByb2QudjEudm9uYWdlbmV0d29ya3MubmV0L3YxL2NlcnRzLzZiYmRmZjUwODBjZjYxNTYzYWZjZmQ5Y2UzMDZiMGQyIn0.eyJwcmluY2lwYWwiOnsiYWNsIjp7InBhdGhzIjp7Ii8qKiI6e319fSwidmlhbUlkIjp7ImVtYWlsIjoiYW5pa2V0Z2FkaGF2aTU3MEBnbWFpbC5jb20iLCJnaXZlbl9uYW1lIjoiQW5pa2V0IE1hbGRldiIsImZhbWlseV9uYW1lIjoiR2FkaGF2aSIsInBob25lX251bWJlciI6IjkxOTk3MDY5OTc2MSIsInBob25lX251bWJlcl9jb3VudHJ5IjoiSU4iLCJvcmdhbml6YXRpb25faWQiOiI5ODE0MTRhOS0yZmQ0LTRkMTgtYjM3Yi00OGUxZDljYTAwN2IiLCJhdXRoZW50aWNhdGlvbk1ldGhvZHMiOlt7ImNvbXBsZXRlZF9hdCI6IjIwMjYtMDctMDVUMTA6MzY6MTEuMTE0NTg4MDYyWiIsIm1ldGhvZCI6ImludGVybmFsIn1dLCJpcFJpc2siOnsiaXNfcHJveHkiOnRydWUsInJpc2tfbGV2ZWwiOjg0fSwidG9rZW5UeXBlIjoidmlhbSIsImF1ZCI6InBvcnR1bnVzLmlkcC52b25hZ2UuY29tIiwiZXhwIjoxNzgzMjQ4NzkyLCJqdGkiOiJlNWY1OGQ1MS01NmQyLTRkZTktOGZjMS01NmMzZjBjOTcyM2MiLCJpYXQiOjE3ODMyNDg0OTIsImlzcyI6IlZJQU0tSUFQIiwibmJmIjoxNzgzMjQ4NDc3LCJzdWIiOiI3YWVlYTExZS0wZmZlLTRkNGQtYjA1MS1kYjg3ODYyZjA3ZjMifX0sImZlZGVyYXRlZEFzc2VydGlvbnMiOnsidmlkZW8tYXBpIjpbeyJhcGlLZXkiOiI2NjYwYzQwYiIsImFwcGxpY2F0aW9uSWQiOiIxNWYxNDliMS03ZTBlLTQwOTUtODA3NC05MGU0NDdjZGFiMDMiLCJtYXN0ZXJBY2NvdW50SWQiOiI2NjYwYzQwYiIsImNhcGFiaWxpdGllcyI6WyJzZW5kLXNtcy1tby10by1tZXNzYWdlcy1hcGkiLCJydGMtdm9pY2UtZW5hYmxlLXZwcmljaW5nIl0sImV4dHJhQ29uZmlnIjp7InZpZGVvLWFwaSI6eyJpbml0aWFsX2xheW91dF9jbGFzc19saXN0IjoiIiwicm9sZSI6Im1vZGVyYXRvciIsInNjb3BlIjoic2Vzc2lvbi5jb25uZWN0Iiwic2Vzc2lvbl9pZCI6IjFfTVg0eE5XWXhORGxpTVMwM1pUQmxMVFF3T1RVdE9EQTNOQzA1TUdVME5EZGpaR0ZpTUROLWZqRTNPRE15TkRnek16QTJNREotV0d4Rk5IRnhibmh0TUhKdmIwTmxkWFpoVTFSTE1WSnZmbjUtIn19fV19LCJhdWQiOiJwb3J0dW51cy5pZHAudm9uYWdlLmNvbSIsImV4cCI6MTc4MzI1MDI5MiwianRpIjoiZDkwNDA3ZTEtOGY1MC00NWIxLTlmNTYtYWEyNjQ3NWNiNzI5IiwiaWF0IjoxNzgzMjQ4NDkyLCJpc3MiOiJWSUFNLUlBUCIsIm5iZiI6MTc4MzI0ODQ3Nywic3ViIjoiN2FlZWExMWUtMGZmZS00ZDRkLWIwNTEtZGI4Nzg2MmYwN2YzIn0.eBFEYF8_Yj78RhzpLWUL5wQrlIQ30YgVAlBfN_FcvyKlC7NScrvck638ffcn7JqUWI960IMDPO9o_lRchpqz66_DmeY4UbfTvhBLUVWsoReQdF6WQYYkAlWogPUJ3xRb7auxm0iLoJCVWsxpaXreh0f1Kflg_sPsuW1ubPU0yiSdNBcltA6fDF8tPSwxQTwoZbEv_3ipVgSo8TABXj8WRLguV_JuOTc_USF1E-dzKlMwTlahksRQUg7Ygm1wSaMXYi9zYuVBadz6Qi3ZKtxLrNgSV4S3mMde5I5--1qdckHdewWpNTvryPAXO4kEtuc3-1DjLsQq43cLTQTpsEZRaQ";

initializeSession();

// Handling all of our errors here by alerting them
function handleError(error) {
  if (error) {
    alert(error.message);
  }
}

function initializeSession() {
  const session = OT.initSession(applicationId, sessionId);

  // Subscribe to a newly created stream
  session.on('streamCreated', function(event) {
    session.subscribe(event.stream, 'subscriber', {
      insertMode: 'append',
      width: '100%',
      height: '100%'
    }, handleError);
  });

  // Create a publisher
  const publisher = OT.initPublisher('publisher', {
    name: 'Aniket',
    style: {buttonDisplayMode: 'on'},    
    insertMode: 'append',
    width: '100%',
    height: '100%'
  }, handleError);

  // Connect to the session
  session.connect(token, function(error) {
    // If the connection is successful, publish to the session
    if (error) {
      handleError(error);
    } else {
      session.publish(publisher, handleError);
    }
  });
}
