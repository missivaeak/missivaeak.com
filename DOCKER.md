# Docker Hub publishing

Create `missivaeak/missivaeak.com` in Docker Hub with the intended visibility. In GitHub, open **Settings → Secrets and variables → Actions** and add a repository secret named `DOCKERHUB_TOKEN`. Use a Docker Hub access token for `missivaeak` with read and write access. Keep the token out of the repository.

After the workflow is merged, a push to `main` or a manual run on `main` builds the Linux image and pushes `missivaeak/missivaeak.com:sha-<full commit SHA>`. The current head of `main` also gets the `latest` tag. The workflow does not contact the VPS. Pull a commit tag to run a specific version.

Build locally with `docker build -t missivaeak.com:local .`. Provide the same strong `JWT_SECRET` to both applications at runtime. Never pass it as a build argument.

The standalone Next.js server listens on port 3000. The browser uses `wss://scrapbook-ws.missivaeak.com`. Override `NEXT_PUBLIC_SCRAPBOOK_WS_SERVER` at build time for another endpoint.
