import * as Sentry from "@sentry/browser";

function init() {
  Sentry.init({
    dsn:
      "https://423c948d72f24c928e46afd2cfb759be@o366921.ingest.sentry.io/5200779",
  });
}

function log(exception, message) {
  console.log(message);
  Sentry.captureException(exception);
}

export default {
  init,
  log,
};
