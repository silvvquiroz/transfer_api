// server.js
const express = require('express');
const app = express();
app.use(express.json());

app.post('/transfer', (req, res) => {
    console.log("Probando API");
    const { userAuthenticated, token, accountFrom, accountTo, funds, amount, currency, time } = req.body;

    // Simular validaciones
    const validAccounts = ['123', '456', '789'];
    const validTime = time >= 9 && time <= 17; // Horario de operación de 9 a 17
    const validCurrency = ['PEN', 'USD'];
    const validToken = ['123456', '654321'];
    const usermaxAmountLimit = 5000;
    const transfLimit = 10000;

    if (!userAuthenticated) {
        return res.status(401).json({ error: 'Error de autenticación' });
    }
    if (!validToken.includes(token)) {
        return res.status(400).json({ error: 'Error de token digital' });
    }
    if (!validAccounts.includes(accountFrom)) {
        return res.status(400).json({ error: 'Error de cuenta de origen' });
    }
    if (!validAccounts.includes(accountTo)) {
        return res.status(400).json({ error: 'Error de cuenta de destino' });
    }
    if (amount > funds) {
        return res.status(400).json({ error: 'Error de fondos disponibles' });
    }
    if (amount <= 0 || amount > 10000) {
        return res.status(400).json({ error: 'Error de monto' });
    }
    if (!validCurrency.includes(currency)) {
        return res.status(400).json({ error: 'Error de tipo de moneda' });
    }
    if (!validTime) {
        return res.status(400).json({ error: 'Error de horario' });
    }

    // Si todas las validaciones pasan
    res.status(200).json({ message: 'Transferencia exitosa' });
});

app.listen(3000, () => {
    console.log('Server running on port 3000');
});
