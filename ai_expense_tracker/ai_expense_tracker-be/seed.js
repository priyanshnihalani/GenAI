const { DatabaseSync } = require('node:sqlite');
const path = require('path');

const dbPath = path.join(__dirname, 'expense.db');
const db = new DatabaseSync(dbPath);

const sampleData = [
    // 2025 Data
    { title: 'Groceries', amount: 120.50, date: '2025-01-15', category: 'Food', description: 'Weekly groceries' },
    { title: 'Electric Bill', amount: 85.00, date: '2025-01-20', category: 'Utilities', description: 'January electricity' },
    { title: 'Uber', amount: 15.20, date: '2025-02-05', category: 'Transport', description: 'Ride to airport' },
    { title: 'Movie Tickets', amount: 30.00, date: '2025-02-14', category: 'Entertainment', description: 'Valentine movie' },
    { title: 'New Shoes', amount: 89.99, date: '2025-03-10', category: 'Shopping', description: 'Running shoes' },
    { title: 'Dinner', amount: 45.00, date: '2025-03-22', category: 'Food', description: 'Dinner with friends' },
    { title: 'Gas', amount: 40.00, date: '2025-04-02', category: 'Transport', description: 'Fuel for car' },
    { title: 'Internet', amount: 60.00, date: '2025-04-15', category: 'Utilities', description: 'Monthly internet' },
    { title: 'Concert Ticket', amount: 120.00, date: '2025-05-18', category: 'Entertainment', description: 'Live music' },
    { title: 'Jacket', amount: 75.00, date: '2025-06-05', category: 'Shopping', description: 'Winter jacket on sale' },
    { title: 'Groceries', amount: 110.00, date: '2025-06-20', category: 'Food', description: 'Restock pantry' },
    { title: 'Water Bill', amount: 35.00, date: '2025-07-10', category: 'Utilities', description: 'Water and trash' },
    { title: 'Train Ticket', amount: 22.50, date: '2025-08-01', category: 'Transport', description: 'Commute to city' },
    { title: 'Video Game', amount: 59.99, date: '2025-09-15', category: 'Entertainment', description: 'New release' },
    { title: 'Phone Bill', amount: 50.00, date: '2025-10-05', category: 'Utilities', description: 'Mobile plan' },
    { title: 'Coffee', amount: 4.50, date: '2025-11-12', category: 'Food', description: 'Morning coffee' },
    { title: 'Christmas Gifts', amount: 250.00, date: '2025-12-10', category: 'Shopping', description: 'Holiday shopping' },
    { title: 'Flight', amount: 350.00, date: '2025-12-20', category: 'Transport', description: 'Holiday travel' },
    
    // 2026 Data
    { title: 'Groceries', amount: 135.00, date: '2026-01-08', category: 'Food', description: 'New year groceries' },
    { title: 'Gym Membership', amount: 45.00, date: '2026-01-15', category: 'Health', description: 'Monthly gym' },
    { title: 'Electric Bill', amount: 92.00, date: '2026-02-05', category: 'Utilities', description: 'Winter heating' },
    { title: 'Uber', amount: 18.50, date: '2026-02-14', category: 'Transport', description: 'Ride home' },
    { title: 'Dinner', amount: 65.00, date: '2026-03-01', category: 'Food', description: 'Birthday dinner' },
    { title: 'Headphones', amount: 199.99, date: '2026-03-20', category: 'Shopping', description: 'Noise cancelling' },
    { title: 'Internet', amount: 60.00, date: '2026-04-05', category: 'Utilities', description: 'Monthly internet' },
    { title: 'Gas', amount: 42.00, date: '2026-04-18', category: 'Transport', description: 'Fuel' },
    { title: 'Movie Tickets', amount: 32.00, date: '2026-05-10', category: 'Entertainment', description: 'Summer blockbuster' },
    { title: 'Groceries', amount: 115.00, date: '2026-05-25', category: 'Food', description: 'Weekly groceries' },
    { title: 'Dentist', amount: 150.00, date: '2026-06-12', category: 'Health', description: 'Checkup' },
    { title: 'Phone Bill', amount: 50.00, date: '2026-07-05', category: 'Utilities', description: 'Mobile plan' },
    { title: 'Books', amount: 45.00, date: '2026-07-20', category: 'Shopping', description: 'Novels' },
    { title: 'Bus Pass', amount: 65.00, date: '2026-08-01', category: 'Transport', description: 'Monthly transit' },
    { title: 'Coffee', amount: 5.50, date: '2026-08-15', category: 'Food', description: 'Latte' },
    { title: 'Concert', amount: 85.00, date: '2026-09-05', category: 'Entertainment', description: 'Local band' },
    { title: 'Groceries', amount: 125.00, date: '2026-09-20', category: 'Food', description: 'Pantry items' },
    { title: 'Electric Bill', amount: 78.00, date: '2026-09-28', category: 'Utilities', description: 'Fall electricity' },
    { title: 'Lunch', amount: 18.00, date: '2026-10-01', category: 'Food', description: 'Work lunch' }
];

try {
    // Make sure table exists just in case
    db.exec(`
      CREATE TABLE IF NOT EXISTS expenses (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT,
        amount REAL,
        date TEXT,
        category TEXT,
        description TEXT
      )
    `);

    const insert = db.prepare('INSERT INTO expenses (title, amount, date, category, description) VALUES (?, ?, ?, ?, ?)');
    
    let count = 0;
    for (const expense of sampleData) {
        insert.run(expense.title, expense.amount, expense.date, expense.category, expense.description);
        count++;
    }
    
    console.log(`Successfully inserted ${count} sample expenses into expense.db`);
} catch (error) {
    console.error("Error seeding database:", error);
}
