// Simple test to check shipper transactions via API
async function testShipperAPI() {
    try {
        // First, get all users to find shipper IDs
        const usersRes = await fetch('http://localhost:3000/api/users?role=SHIPPER');
        const shippers = await usersRes.json();

        console.log('\n=== SHIPPERS ===');
        console.log(JSON.stringify(shippers, null, 2));

        if (shippers.length > 0) {
            const shipperId = shippers[0].id;
            console.log(`\n\n=== TRANSACTIONS FOR SHIPPER: ${shipperId} ===`);

            const txRes = await fetch(`http://localhost:3000/api/transactions?userId=${shipperId}&role=SHIPPER`);
            const transactions = await txRes.json();

            console.log(JSON.stringify(transactions, null, 2));
        }

        // Also check all transactions
        console.log('\n\n=== ALL TRANSACTIONS (Admin view) ===');
        const allTxRes = await fetch('http://localhost:3000/api/transactions?role=ADMIN');
        const allTx = await allTxRes.json();

        allTx.forEach(tx => {
            console.log(`\nTX ${tx.id}: Status=${tx.status}, ShipperId=${tx.shipperId || 'None'}, Country=${tx.countryId}`);
        });

    } catch (error) {
        console.error('Error:', error);
    }
}

testShipperAPI();
