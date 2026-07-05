// replace these values with those generated in your Video API account
var applicationId = "755ab04d-eb0c-4e8a-ba2a-c0cb42744b5d";
var sessionId = "2_MX43NTVhYjA0ZC1lYjBjLTRlOGEtYmEyYS1jMGNiNDI3NDRiNWR-fjE3ODMyNTM2MDc1MTF-Y2wwOTRsbVcxMURyLy9ZZklLa2xzMThBfn5-";
var token = "eyJhbGciOiJSUzI1NiIsImprdSI6Imh0dHBzOi8vYW51YmlzLWNlcnRzLWMxLXVzdzIucHJvZC52MS52b25hZ2VuZXR3b3Jrcy5uZXQvandrcyIsImtpZCI6IkNOPVZvbmFnZSAxdmFwaWd3IEludGVybmFsIENBOjozODg1NDUyMTM0NDM4MDE5NDUxNDQ3MTQ3MDc2NzQ4NDA4NDI5MCIsInR5cCI6IkpXVCIsIng1dSI6Imh0dHBzOi8vYW51YmlzLWNlcnRzLWMxLXVzdzIucHJvZC52MS52b25hZ2VuZXR3b3Jrcy5uZXQvdjEvY2VydHMvYTUzMmQwMzgyMDAwM2RkM2IzYTQwYzE1ZTcxNWZjY2IifQ.eyJwcmluY2lwYWwiOnsiYWNsIjp7InBhdGhzIjp7Ii8qKiI6e319fSwidmlhbUlkIjp7ImVtYWlsIjoiYW5pa2V0Z2FkaGF2aTU3MEBnbWFpbC5jb20iLCJnaXZlbl9uYW1lIjoiQW5pa2V0IE1hbGRldiIsImZhbWlseV9uYW1lIjoiR2FkaGF2aSIsInBob25lX251bWJlciI6IjkxOTk3MDY5OTc2MSIsInBob25lX251bWJlcl9jb3VudHJ5IjoiSU4iLCJvcmdhbml6YXRpb25faWQiOiI5ODE0MTRhOS0yZmQ0LTRkMTgtYjM3Yi00OGUxZDljYTAwN2IiLCJhdXRoZW50aWNhdGlvbk1ldGhvZHMiOlt7ImNvbXBsZXRlZF9hdCI6IjIwMjYtMDctMDVUMTA6MzY6MTEuMTE0NTg4MDYyWiIsIm1ldGhvZCI6ImludGVybmFsIn1dLCJpcFJpc2siOnsiaXNfcHJveHkiOnRydWUsInJpc2tfbGV2ZWwiOjg0fSwidG9rZW5UeXBlIjoidmlhbSIsImF1ZCI6InBvcnR1bnVzLmlkcC52b25hZ2UuY29tIiwiZXhwIjoxNzgzMjUzOTA2LCJqdGkiOiIyODg2ZmU3OS1iZTdiLTQ5ZWUtYTQxOS1lYmFmYjI3ZDEwNDgiLCJpYXQiOjE3ODMyNTM2MDYsImlzcyI6IlZJQU0tSUFQIiwibmJmIjoxNzgzMjUzNTkxLCJzdWIiOiI3YWVlYTExZS0wZmZlLTRkNGQtYjA1MS1kYjg3ODYyZjA3ZjMifX0sImZlZGVyYXRlZEFzc2VydGlvbnMiOnsidmlkZW8tYXBpIjpbeyJhcGlLZXkiOiI2NjYwYzQwYiIsImFwcGxpY2F0aW9uSWQiOiI3NTVhYjA0ZC1lYjBjLTRlOGEtYmEyYS1jMGNiNDI3NDRiNWQiLCJtYXN0ZXJBY2NvdW50SWQiOiI2NjYwYzQwYiIsImNhcGFiaWxpdGllcyI6WyJzZW5kLXNtcy1tby10by1tZXNzYWdlcy1hcGkiLCJydGMtdm9pY2UtZW5hYmxlLXZwcmljaW5nIl0sImV4dHJhQ29uZmlnIjp7InZpZGVvLWFwaSI6eyJpbml0aWFsX2xheW91dF9jbGFzc19saXN0IjoiIiwicm9sZSI6Im1vZGVyYXRvciIsInNjb3BlIjoic2Vzc2lvbi5jb25uZWN0Iiwic2Vzc2lvbl9pZCI6IjJfTVg0M05UVmhZakEwWkMxbFlqQmpMVFJsT0dFdFltRXlZUzFqTUdOaU5ESTNORFJpTldSLWZqRTNPRE15TlRNMk1EYzFNVEYtWTJ3d09UUnNiVmN4TVVSeUx5OVpaa2xMYTJ4ek1UaEJmbjUtIn19fV19LCJhdWQiOiJwb3J0dW51cy5pZHAudm9uYWdlLmNvbSIsImV4cCI6MTc4MzI1NTQyOSwianRpIjoiNmI2NTQ1NjAtMmE5ZC00MmQzLTg2NWItMzE3MjQ3ODc5NzYyIiwiaWF0IjoxNzgzMjUzNjI5LCJpc3MiOiJWSUFNLUlBUCIsIm5iZiI6MTc4MzI1MzYxNCwic3ViIjoiN2FlZWExMWUtMGZmZS00ZDRkLWIwNTEtZGI4Nzg2MmYwN2YzIn0.aCEMAwJewBmYAIqykkq5-if8JPmWdrpOZ-5vEZtrEh2Q3pGgfdqSq_it5ztKwT1_UwgRFMejRODBjRSXWzDf1H5w50LxMqHthGmCR9UW6m350Or1KLFtMyjPhqqMNfj0-qDFxPsMhhEVVixrZXFc4G4OG6fKaxkHryJkreoeRN9sQu7Pt0gYfai_dQBFmayV0DBrU7Rkjf81tEg4lVJTzqaGubWVPWwchB5K0MZEdK-vCM2Crt-28zkQvyhaZML2b9S98bzHscayWFRTvuZFyEdmLCami_GyXw-_ho2UwobozE6lqz-qNqNoohb1w4QC3iULuIwrJhKVrsmv17_8LQ";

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
