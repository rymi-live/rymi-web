# @rymi/web

Browser SDK for Rymi voice agents over WebRTC.

```bash
npm install @rymi/web
```

## Quick start

Generate a publishable key for your agent in the dashboard or through the [keys API](https://docs.rymi.live/api/keys). Then connect from the browser:

```typescript
import { Rymi } from '@rymi/web';

async function startCall() {
  const call = Rymi.createCall({
    publishableKey: 'sb_publishable_...'
  });

  call.on('started', () => {
    console.log('Connected. Speak now.');
  });

  call.on('transcript', ({ role, text }) => {
    console.log(`${role}: ${text}`);
  });

  call.on('ended', ({ reason }) => {
    console.log('Call ended:', reason);
  });

  await call.connect();
}
```

## Two ways to connect

**Publishable key (recommended):** Connect directly from your frontend with a scoped publishable key (`sb_publishable_...`) tied to a specific agent. Publishable keys are write-only: they can only initiate WebRTC calls for that agent and cannot read call history or access account data. Secret keys never go in browser code; the browser holds a publishable key.

**Backend proxy:** If you need dynamic agent selection or custom logic before a call starts, your backend can call `POST /v1/calls` with `{ agent_id: "...", participants: [{ transport: "webrtc", identity: "browser" }] }` and pass the resulting `access.url` and `access.token` to the SDK:

```ts
const call = Rymi.createCall({ url: accessUrl, token: accessToken });
call.on('transcript', ({ role, text }) => console.log(role, text));
await call.connect();
```

## API

### `Rymi.createCall(config)`

| Property | Type | Description |
|---|---|---|
| `publishableKey` | string | Your key starting with `sb_publishable_`; legacy `rymi_pk_` keys are still accepted |
| `url` | string | LiveKit URL from `POST /v1/calls` response when using backend-proxy mode |
| `token` | string | Access token from `POST /v1/calls` response when using backend-proxy mode |
| `autoMic` | boolean | Start with mic on (default: `true`) |
| `apiUrl` | string | Optional: Override API endpoint. Defaults to `https://api.rymi.live` |
| `identity` | string | Optional browser participant identity. Defaults to `browser` |
| `metadata` | object | Optional call metadata forwarded to the backend when the session is created (publishable-key mode) |

### `RymiCall` Methods

| Method | Description |
|---|---|
| `call.mute()` | Mute the user's microphone |
| `call.unmute()` | Unmute the user's microphone |
| `call.connect()` | Start the prepared call |
| `call.end()` | End the call |
| `call.resumeAudio()` | Resume agent audio after browser autoplay blocked it, must be called from a user gesture (e.g. a click handler) |
| `call.isMuted` | `boolean`, is mic muted? |
| `call.canPlayAudio` | `boolean`, is agent audio currently allowed to play? |
| `call.status` | `'idle' \| 'connecting' \| 'connected' \| 'ended' \| 'error'` |

### `RymiCall` Events

| Event | Payload | Description |
|---|---|---|
| `started` | - | Mic connected, call is live |
| `transcript` | `{ role, text }` | Speech-to-text output |
| `transcriptChange` | `LiveTranscript` | The live transcript, already projected: `{ entries, karaoke }`. Render `entries` directly. |
| `sentence` | `RymiSentenceEvent { role, turnKey, sentenceKey, text, revealedChars, final }` | Word-by-word agent reveal |
| `thinking` | `RymiThinkingEvent { text? }` | AI is processing |
| `ended` | `{ reason }` | Call terminated |
| `error` | `Error` | Something went wrong |
| `status` | `RymiCallStatus` | Call status changed |
| `diagnostic` | `{ stage, status, message, timestamp }` | Connection lifecycle progress |
| `audioPlayback` | `{ blocked }` | Browser autoplay blocked/unblocked agent audio. When `blocked: true`, show a button that calls `call.resumeAudio()` from the click, otherwise the user can't hear the agent |

## Links

- Full reference: https://docs.rymi.live/api/sdk-web
- Quickstart: https://docs.rymi.live/guide/quickstart
- Node SDK for server-side calls: https://www.npmjs.com/package/@rymi/node
- Rymi: https://www.rymi.live
