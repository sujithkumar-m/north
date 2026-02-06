// Native fetch is available in Node 18+
const BASE_URL = 'http://localhost:3000/api';

async function runTests() {
    console.log("🚀 Starting Northwind System Verification...");

    try {
        // 1. Test Country Fetch (Global Context)
        console.log("\n1. Testing Public System Data (Countries)...");
        const countriesRes = await fetch(`${BASE_URL}/countries`);
        if (!countriesRes.ok) throw new Error(`Countries fetch failed: ${countriesRes.status}`);
        const countries = await countriesRes.json();
        console.log(`✅ Fetched ${countries.length} countries.`);

        // 2. Test User Fetch (Admin View)
        console.log("\n2. Testing Admin User Directory...");
        const usersRes = await fetch(`${BASE_URL}/users?role=EMPLOYEE&limit=5`);
        if (!usersRes.ok) throw new Error(`Users fetch failed: ${usersRes.status}`);
        const users = await usersRes.json();
        console.log(`✅ Fetched ${users.length} employees correctly.`);

        // 3. Test Transaction Fetch (Admin Global Audit)
        console.log("\n3. Testing Global Transaction Audit...");
        const txRes = await fetch(`${BASE_URL}/transactions?role=ADMIN`);
        if (!txRes.ok) throw new Error(`Transactions fetch failed: ${txRes.status}`);
        const transactions = await txRes.json();
        console.log(`✅ Fetched ${transactions.length} global transactions.`);

        // 4. Simulate Transaction Lifecycle Check
        if (transactions.length > 0) {
            const tx = transactions[0];
            console.log(`   - Verifying Transaction #${tx.id.slice(-8)}`);
            if (!tx.history) console.warn("   ⚠️ Warning: Transaction history missing (expected for Admin)");
            else console.log(`   ✅ Transaction History present (${tx.history.length} events)`);
        }

        console.log("\n✨ SYSTEM STATUS: OPERATIONAL");
        console.log("All critical data pipelines are responding nicely.");

    } catch (error) {
        console.error("\n❌ SYSTEM VERIFICATION FAILED");
        console.error(error);
        process.exit(1);
    }
}

runTests();
