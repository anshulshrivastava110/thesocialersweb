// Feature switches.
//
// Login/signup needs a persistent database and AUTH_SECRET, which the live site
// doesn't have yet. It is always on in local development; on a deployed site it
// stays hidden until NEXT_PUBLIC_ENABLE_AUTH=true is set in the hosting environment.
export const AUTH_ENABLED =
  process.env.NEXT_PUBLIC_ENABLE_AUTH === "true" || process.env.NODE_ENV === "development"
