const otpMap = new Map();

// OTP with expiry 5Minutes 
function saveOtp(email, otp) {
  otpMap.set(email, {
    otp,
    expiresAt: Date.now() + 5 * 60 * 1000, 
  });
}

// Verify OTP and clear up expired OTPs
function verifyOtp(email, otp) {
  const record = otpMap.get(email);
  if (!record) return false;

  if (record.expiresAt < Date.now()) {
    otpMap.delete(email);
    return false;
  }

  if (record.otp === otp) {
    otpMap.delete(email);
    return true;
  }

  return false;
}

module.exports = { saveOtp, verifyOtp };
