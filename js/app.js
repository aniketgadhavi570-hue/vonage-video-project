// replace these values with those generated in your Video API account
var applicationId = "5d65550a-9ed8-41a2-b2f7-dd232c9502e9";
var sessionId = "1_MX41ZDY1NTUwYS05ZWQ4LTQxYTItYjJmNy1kZDIzMmM5NTAyZTl-fjE3ODI5MjUxODMzMzB-dWNpalE4RXo3RDNKRkNtL0h2OGsxVjk5fn5-";
var token = "eyJhbGciOiJSUzI1NiIsImprdSI6Imh0dHBzOi8vYW51YmlzLWNlcnRzLWMxLXVzdzIucHJvZC52MS52b25hZ2VuZXR3b3Jrcy5uZXQvandrcyIsImtpZCI6IkNOPVZvbmFnZSAxdmFwaWd3IEludGVybmFsIENBOjozODg1NDUyMTM0NDM4MDE5NDUxNDQ3MTQ3MDc2NzQ4NDA4NDI5MCIsInR5cCI6IkpXVCIsIng1dSI6Imh0dHBzOi8vYW51YmlzLWNlcnRzLWMxLXVzdzIucHJvZC52MS52b25hZ2VuZXR3b3Jrcy5uZXQvdjEvY2VydHMvYTUzMmQwMzgyMDAwM2RkM2IzYTQwYzE1ZTcxNWZjY2IifQ.eyJwcmluY2lwYWwiOnsiYWNsIjp7InBhdGhzIjp7Ii8qKiI6e319fSwidmlhbUlkIjp7ImVtYWlsIjoiYW5pa2V0Z2FkaGF2aTU3MEBnbWFpbC5jb20iLCJnaXZlbl9uYW1lIjoiQW5pa2V0IE1hbGRldiIsImZhbWlseV9uYW1lIjoiR2FkaGF2aSIsInBob25lX251bWJlciI6IjkxOTk3MDY5OTc2MSIsInBob25lX251bWJlcl9jb3VudHJ5IjoiSU4iLCJvcmdhbml6YXRpb25faWQiOiI5ODE0MTRhOS0yZmQ0LTRkMTgtYjM3Yi00OGUxZDljYTAwN2IiLCJhdXRoZW50aWNhdGlvbk1ldGhvZHMiOlt7ImNvbXBsZXRlZF9hdCI6IjIwMjYtMDctMDFUMTY6MzY6MzcuNDg3MzEwNDU4WiIsIm1ldGhvZCI6ImludGVybmFsIn1dLCJpcFJpc2siOnsicmlza19sZXZlbCI6MH0sInRva2VuVHlwZSI6InZpYW0iLCJhdWQiOiJwb3J0dW51cy5pZHAudm9uYWdlLmNvbSIsImV4cCI6MTc4MjkyNjgyOCwianRpIjoiN2IzZmNjM2EtY2U4MC00MjU5LWE3OTYtYTFhMzA2M2Q3OThkIiwiaWF0IjoxNzgyOTI2NTI4LCJpc3MiOiJWSUFNLUlBUCIsIm5iZiI6MTc4MjkyNjUxMywic3ViIjoiN2FlZWExMWUtMGZmZS00ZDRkLWIwNTEtZGI4Nzg2MmYwN2YzIn19LCJmZWRlcmF0ZWRBc3NlcnRpb25zIjp7InZpZGVvLWFwaSI6W3siYXBpS2V5IjoiNjY2MGM0MGIiLCJhcHBsaWNhdGlvbklkIjoiNWQ2NTU1MGEtOWVkOC00MWEyLWIyZjctZGQyMzJjOTUwMmU5IiwibWFzdGVyQWNjb3VudElkIjoiNjY2MGM0MGIiLCJjYXBhYmlsaXRpZXMiOlsic2VuZC1zbXMtbW8tdG8tbWVzc2FnZXMtYXBpIiwicnRjLXZvaWNlLWVuYWJsZS12cHJpY2luZyJdLCJleHRyYUNvbmZpZyI6eyJ2aWRlby1hcGkiOnsiaW5pdGlhbF9sYXlvdXRfY2xhc3NfbGlzdCI6IiIsInJvbGUiOiJtb2RlcmF0b3IiLCJzY29wZSI6InNlc3Npb24uY29ubmVjdCIsInNlc3Npb25faWQiOiIxX01YNDFaRFkxTlRVd1lTMDVaV1E0TFRReFlUSXRZakptTnkxa1pESXpNbU01TlRBeVpUbC1makUzT0RJNU1qVXhPRE16TXpCLWRXTnBhbEU0UlhvM1JETktSa050TDBoMk9Hc3hWams1Zm41LSJ9fX1dfSwiYXVkIjoicG9ydHVudXMuaWRwLnZvbmFnZS5jb20iLCJleHAiOjE3ODI5MjgzMjksImp0aSI6IjZkZTk2NzdmLTA3YTctNDk2NC1hOGI4LTJkN2EwNzBiMTFiMiIsImlhdCI6MTc4MjkyNjUyOSwiaXNzIjoiVklBTS1JQVAiLCJuYmYiOjE3ODI5MjY1MTQsInN1YiI6IjdhZWVhMTFlLTBmZmUtNGQ0ZC1iMDUxLWRiODc4NjJmMDdmMyJ9.uAj_Av1Yu1Y4Rxce9QxmGHhLcHJ_AqwRbl_vmouSPUzYzT1DzrrM5XVV4yCNxyTuY83uTCsPF8O42kfXTktg6MhfPct6lzRlziFKzfJffXBvQhmt7pnkxaETnuKUDj5YEgtrTB1WRa9UgqSWW7pmdyRPiyRZmV0PrMDeYUZu8IZraatuPyy07zQtoCcEJRYk-Fr8S1d9LojDkX16I_YLXmiXNfEHSJr_umFU39PdlKX2vHQHceVkOUKbNdxACH2cIZSP3TJhNbVOM2nqFn85GWVQ2W68jPEhnZRtqxcUOEwOoE5UwwpbeXa6vDOzqT7yUwVcfs4v2R3P94dIXCj-ZA";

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
    style: {buttonDisplayMode: 'on'}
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
