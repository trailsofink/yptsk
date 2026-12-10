# YPTSK - Yap Task

Yap Task is a simple chat task manager created using [Twurple.js](https://twurple.js.org/) Twitch API Library. Currently YPTSK is only run locally and has limited commands.

## Commands

| Command | Description          |
| ------- | -------------------- |
| `!ping` | Replies with `Pong!` |

_Task commands (create, list, complete) are currently in development._

## Installation

1. Clone the repository and install Node packages

```bash
git clone <repo-url>
cd twitch_taskbot
npm install
```

2. API token setup

Currently there is no DB — all API keys and tokens are managed using Twurple's auto-refreshing tokens. [Read more here](https://twurple.js.org/docs/auth/providers/refreshing.html).

- Create a file called `tokens.json` in the project root and paste the following:

```json
{
  "accessToken": "{INITIAL_ACCESS_TOKEN}",
  "refreshToken": "{INITIAL_REFRESH_TOKEN}",
  "expiresIn": 0,
  "obtainmentTimestamp": 0
}
```

- Create an application in the [Twitch Developer Console](https://dev.twitch.tv/console)
- Set OAuth Redirect URL to `http://localhost:3000`
- Set Client Type to **Confidential**
- Create a `.env` file in the project root with your Client ID and Secret:

```bash
CLIENT_ID=your_client_id
CLIENT_SECRET=your_client_secret
TWITCH_USER=your_twich_username
```

- Install the [Twitch CLI](https://dev.twitch.tv/docs/cli/) via [brew](https://brew.sh)
- Run `twitch token -u -s "user:read:chat user:write:chat chat:read chat:edit"`
- Copy the access token and refresh token into `tokens.json`

## Running

```bash
npm run build
```
