# Node.js CI/CD Pipeline on AWS EC2

A beginner-friendly CI/CD pipeline: every push to `main` is tested by GitHub Actions and, if the tests pass, deployed automatically to an AWS EC2 server.

## Architecture

```mermaid
flowchart LR
    A[Developer] -->|git push| B[GitHub]
    B --> C[CI: test on GitHub-hosted runner]
    C -->|pass| D[CD: self-hosted runner on EC2]
    D --> E[PM2 restarts the app]
    E --> F[Health check]
    C -->|fail| G[Deployment skipped]
```

## Tech Stack

| Tool | Purpose |
|---|---|
| Node.js 24, Express | Web application |
| `node:test` | Automated testing |
| GitHub Actions | CI/CD automation |
| AWS EC2 (Ubuntu) | Hosting server |
| PM2 | Process manager |

## Project Structure

```
.
├── .github/workflows/ci.yml   # Pipeline definition
├── src/
│   ├── app.js                 # Routes
│   └── server.js              # Server entry point
├── test/app.test.js           # Tests
├── .gitignore
├── package.json
└── package-lock.json
```

## Run Locally

```bash
npm install
npm test
npm start
```

The app runs at `http://localhost:3000`.

| Endpoint | Description |
|---|---|
| `GET /` | Welcome message |
| `GET /health` | Returns `{"status":"ok"}` |

## Pipeline

| Job | Runs on | Trigger | Steps |
|---|---|---|---|
| `test` | GitHub-hosted Ubuntu | Push and pull request to `main` | Checkout, `npm ci`, `npm test` |
| `deploy` | Self-hosted (EC2) | Push to `main`, after `test` passes | Checkout, `npm ci`, PM2 restart, health check |

## Server Setup

1. Launch an Ubuntu EC2 instance.
2. Configure the security group:

   | Port | Source | Purpose |
   |---|---|---|
   | 22 | My IP | SSH |
   | 3000 | 0.0.0.0/0 | Application |

3. Install Node.js, Git and PM2:

   ```bash
   sudo apt update
   curl -fsSL https://deb.nodesource.com/setup_24.x | sudo -E bash -
   sudo apt install -y nodejs git
   sudo npm install -g pm2
   ```

4. Add a runner from **Settings → Actions → Runners**, run the commands shown there, then install it as a service:

   ```bash
   sudo ./svc.sh install
   sudo ./svc.sh start
   ```

5. Start PM2 on reboot: run `pm2 startup`, execute the command it prints, then run `pm2 save`.

## Troubleshooting

| Problem | Fix |
|---|---|
| SSH `UNPROTECTED PRIVATE KEY FILE` | Restrict the `.pem` file to your user only |
| SSH connection timed out | Update the SSH rule to your current IP |
| Job waiting for a runner | Check `sudo ./svc.sh status` |
| Site not loading | Check the port 3000 rule and use `http` |
| App crashing | Check `pm2 logs my-app` |

## Security Notes

- Keep the repository private when using a self-hosted runner.
- Never commit `.pem` keys, tokens or `.env` files.

## Cleanup

To stop ongoing charges, terminate the EC2 instance and remove the runner from the repository settings.

## Future Improvements

- Dockerize the application
- Add Nginx as a reverse proxy with HTTPS
- Use an Elastic IP or a domain name