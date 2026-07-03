const { testSheetAccess } = require('../src/config/google');

module.exports = async (req, res) => {
  try {
    const result = await testSheetAccess();
    res.status(200).json({ 
      success: result,
      timestamp: new Date().toISOString()
    });
  } catch (err) {
    res.status(500).json({ 
      success: false, 
      error: err.message,
      details: err.response?.data
    });
  }
};