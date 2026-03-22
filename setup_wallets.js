const { generatePrivateKey } = require('viem/accounts');
const fs = require('fs');

const agentAPrivKey = generatePrivateKey();
const agentBPrivKey = generatePrivateKey();

fs.writeFileSync('.env', `AGENT_A_PRIVATE_KEY=${agentAPrivKey}\nAGENT_B_PRIVATE_KEY=${agentBPrivKey}\n`);
console.log('Wallets generated successfully in .env');
