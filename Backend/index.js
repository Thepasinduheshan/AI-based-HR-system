const mongoose = require("mongoose");
require("dotenv").config();
const HRTeamBuilderCLI = require("./cli");

console.log("🚀 HR Team Builder - CLI Version");
console.log('📋 Run "npm run cli" to start the interactive CLI');
console.log('📋 Run "npm run test-day3" to test CLI commands');

console.log("🚀 HR Team Builder - Day 1 Complete!");
console.log("📋 Available commands:");
console.log("   npm run init-db      - Initialize database with sample data");
console.log("   npm run test-day1    - Test Day 1 agent tools");
console.log("   node testDB.js       - Test database connection");

const testConnection = async () => {
  try {
    const cli = new HRTeamBuilderCLI();
    await cli.connectDB();
    console.log("✅ Database connection successful");

    const Employee = require("./models/Employee");
    const employeeCount = await Employee.countDocuments();
    console.log(`📊 Total employees: ${employeeCount}`);
  } catch (error) {
    console.error("❌ Connection test failed:", error.message);
  }
};

// Run test if this file is executed directly
if (require.main === module) {
  testConnection();
}

module.exports = testConnection;
