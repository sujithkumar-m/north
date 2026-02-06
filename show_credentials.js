const fs = require('fs');

async function saveCredentials() {
    try {
        const response = await fetch('http://localhost:3000/api/users');
        const users = await response.json();

        const activeUsers = users.filter(u => u.status === 'ACTIVE');

        let output = '\n';
        output += '═══════════════════════════════════════════════════════════════\n';
        output += '                  LOGIN CREDENTIALS                            \n';
        output += '═══════════════════════════════════════════════════════════════\n';
        output += 'NOTE: You must select the correct ROLE when logging in!\n';
        output += '═══════════════════════════════════════════════════════════════\n\n';

        const roles = ['EMPLOYEE', 'SHIPPER', 'CUSTOMER', 'SUPPLIER', 'MANAGER', 'ADMIN'];

        roles.forEach(role => {
            const usersInRole = activeUsers.filter(u => u.role === role);
            if (usersInRole.length > 0) {
                output += `\n【 ${role} 】\n`;
                output += '─────────────────────────────────────────────────────────────\n';
                usersInRole.forEach(u => {
                    output += `  Name:     ${u.name || 'N/A'}\n`;
                    output += `  Email:    ${u.email}\n`;
                    output += `  Password: password123\n`;
                    output += `  Country:  ${u.countryId || 'Global'}\n`;
                    output += '\n';
                });
            }
        });

        output += '═══════════════════════════════════════════════════════════════\n\n';

        fs.writeFileSync('LOGIN_CREDENTIALS.txt', output);
        console.log('✅ Credentials saved to LOGIN_CREDENTIALS.txt');
        console.log(output);

    } catch (error) {
        console.error('Error:', error.message);
    }
}

saveCredentials();
