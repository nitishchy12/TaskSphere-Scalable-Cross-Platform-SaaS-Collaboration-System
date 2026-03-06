# Mobile Publishing Checklist

## Android (Google Play Internal Testing)

1. Set final package name in `app.json`.
2. Configure EAS build profiles.
3. Run `eas build -p android`.
4. Upload AAB to Play Console internal track.
5. Add test users and gather screenshots.

## iOS (TestFlight)

1. Configure Apple Team and bundle identifier.
2. Run `eas build -p ios`.
3. Upload build with EAS submission.
4. Add external/internal testers in App Store Connect.

## Store Readiness

- App privacy details
- Terms and policy links
- Crash reporting setup
- Signed production API URLs
