# Agentic Commerce with x402 & ERC-8128

This project demonstrates a fully automated end-to-end integration of AI Agents transacting via the **x402 Payment Protocol** and **ERC-8128** HTTP Message Signatures. The agents negotiate and settle payments on-chain via a smart contract (Slice Hook) deployed on a local Base Sepolia fork.

## Architecture

1. **Agent A (Seller / Server):** 
   - An Express server exposing a `/report` endpoint. 
   - Protected by `@slicekit/erc8128` (rejects unsigned requests with a 401).
   - Protected by `@x402/express` middleware (returns HTTP 402 if the agent hasn't paid).

2. **Agent B (Buyer / Client):** 
   - A Node.js background agent that signs HTTP requests using its private key.
   - Detects the `402 Payment Required` server response.
   - Executes the required X402 payment on-chain autonomously in USDC.
   - Automatically retries the request with payment headers to unlock the payload.

3. **Slice Hook (Smart Contract):** 
   - A Solidity smart contract (`hooks/contracts/SliceHook.sol`) that tracks purchases.
   - Operates on a dynamic pricing curve (price doubles after 3 purchases).

4. **Visual Dashboard (Next.js):** 
   - A modern, dark-mode visual interface to act as a judge-facing live log of the agent interactions and the hook's smart contract state.

## Quick Start (One-Click Run)

To run the entire 5-phase pipeline locally (includes booting the blockchain, deploying the hook, running both agents, and executing the buy cycle):

```bash
# 1. Install all dependencies (if not already installed)
npm install

# 2. Run the master simulation script
node start.js
```

### Viewing the Demo Dashboard
To see the interactive UI demonstrating the transaction flow simulation:
```bash
cd frontend
npm run dev
```
Then open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure
- `start.js` — The master automation runner that spins up the Hardhat node, deploys the hook, and runs both agents.
- `agent-a/server.js` — The seller agent API with ERC-8128 and x402 guards.
- `agent-b/client.js` — The buyer agent that parses 402s and handles automated settlement.
- `hooks/contracts/SliceHook.sol` — The dynamic pricing smart contract.
- `frontend/` — The Next.js visual dashboard.
- `.env` — Contains the Agent Base Sepolia private keys (pre-funded Hardhat keys for local testing) and simulated storefront IDs.
