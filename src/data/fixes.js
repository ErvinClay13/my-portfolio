// Real problems from these projects: what went wrong, why, and what fixed it.
export const fixes = [
  {
    app: "DiaBeat",
    title: "Evening readings saved under the wrong day",
    problem: "Blood sugar logged after about 6 PM showed up under tomorrow's date.",
    cause: "The app worked out dates in universal time, which is hours ahead of Chicago.",
    fix: "Switched every date to the phone's own time zone, then ran the same checks on the old and new code with the clock set to evening.",
  },
  {
    app: "DiaBeat",
    title: "Health data shared between accounts",
    problem: "Found in testing, before the app was released: if two people used one phone, the second could see the first one's readings and medications.",
    cause: "Data on the phone was saved under one shared name instead of under each account.",
    fix: "Saved everything by account, then switched between two test accounts to confirm each one sees only its own information.",
  },
  {
    app: "Hello Allie",
    title: "Sign-up showed the wrong error",
    problem: "Some people creating an account were told \"Invalid email or password\".",
    cause: "The email already had an account, so the app quietly tried to sign in with the new password and failed.",
    fix: "The app now says the account exists and offers sign-in or a password reset.",
  },
];
