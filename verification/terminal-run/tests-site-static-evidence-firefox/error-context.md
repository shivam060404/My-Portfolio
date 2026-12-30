# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/site.spec.ts >> static evidence
- Location: tests/site.spec.ts:5:5

# Error details

```
Error: browserType.launch: Failed to launch the browser process.
Browser logs:

<launching> /Users/shivamkumar/Library/Caches/ms-playwright/firefox-1555/firefox/Nightly.app/Contents/MacOS/firefox -no-remote -headless -profile /var/folders/69/fqwzr54n1hn7gcgsslv5vs1h0000gn/T/playwright_firefoxdev_profile-c4kiYl -juggler-pipe -silent
<launched> pid=8864
[pid=8864][err] *** You are running in headless mode.
[pid=8864][err] Could not find profile folder.
[pid=8864] <process did exit: exitCode=1, signal=null>
[pid=8864] starting temporary directories cleanup
Call log:
  - <launching> /Users/shivamkumar/Library/Caches/ms-playwright/firefox-1555/firefox/Nightly.app/Contents/MacOS/firefox -no-remote -headless -profile /var/folders/69/fqwzr54n1hn7gcgsslv5vs1h0000gn/T/playwright_firefoxdev_profile-c4kiYl -juggler-pipe -silent
  - <launched> pid=8864
  - [pid=8864][err] *** You are running in headless mode.
  - [pid=8864][err] Could not find profile folder.
  - [pid=8864] <process did exit: exitCode=1, signal=null>
  - [pid=8864] starting temporary directories cleanup
  - [pid=8864] <gracefully close start>
  - [pid=8864] <kill>
  - [pid=8864] <skipped force kill spawnedProcess.killed=false processClosed=true>
  - [pid=8864] finished temporary directories cleanup
  - [pid=8864] <gracefully close end>

```