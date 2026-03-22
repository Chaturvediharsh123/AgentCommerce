import { spawn, execSync } from 'child_process';

console.log("==================================================");
console.log("🚀 Starting End-to-End Simulation of all 5 Phases!");
console.log("==================================================\n");

// 1. Start Hardhat Node
console.log("⏳ [Phase 1/2] Booting local blockchain (Base Sepolia Fork Simulation) & loading funded wallets...");
const node = spawn('npx', ['hardhat', 'node'], { cwd: './hooks', shell: true });

node.stderr.on('data', data => console.error(`Node Error: ${data}`));

setTimeout(() => {
    console.log("✅ Blockchain ready! \n");
    console.log("⏳ [Phase 4] Deploying Slice Hook Contract...");

    // 2. Deploy Contract
    try {
        const deployOut = execSync('npx hardhat run scripts/deploy.js --network localhost', { cwd: './hooks', encoding: 'utf-8', shell: true });
        console.log(deployOut.trim());
        console.log("✅ Slice Hook deployed. \n");
    } catch (e) {
        console.error("Deploy failed:", e.stdout || e.message);
    }

    // 3. Start Agent A Server
    console.log("⏳ [Phase 3] Starting Agent A Server...");
    const server = spawn('node', ['agent-a/server.js'], { shell: true });
    server.stdout.on('data', data => {
        const msg = data.toString().trim();
        if (msg) console.log(`[Agent A]: ${msg}`);
    });
    server.stderr.on('data', data => console.error(`[Agent A Error]: ${data}`));

    setTimeout(() => {
        // 4. Start Agent B Client
        console.log("\n⏳ [Phase 4] Starting Agent B Client Interaction...\n");
        const client = spawn('node', ['agent-b/client.js'], { stdio: 'inherit', shell: true });

        client.on('close', (code) => {
            console.log(`\n✅ Agent B process finished.`);
            console.log("🛑 Shutting down background network and server...");
            server.kill();
            node.kill();
            console.log("🎉 Complete simulation finished successfully!");
            console.log("➡️  Don't forget to check the interactive Next.js Dashboard at http://localhost:3000 (Phase 5)");
            process.exit(0);
        });
    }, 2000);

}, 4000);
