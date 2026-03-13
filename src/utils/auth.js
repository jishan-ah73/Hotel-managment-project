// Auth Utility Functions utilizing LocalStorage

export const getUsers = () => {
  const users = localStorage.getItem('hotel_users');
  return users ? JSON.parse(users) : [];
};

export const saveUsers = (users) => {
  localStorage.setItem('hotel_users', JSON.stringify(users));
};

export const signupUser = (userData) => {
  const users = getUsers();
  const existingUser = users.find(u => u.email === userData.email);

  if (existingUser) {
    return { success: false, message: 'Email already registered.' };
  }

  // Generate a random 4-digit OTP
  const otp = Math.floor(1000 + Math.random() * 9000).toString();

  const newUser = {
    ...userData,
    verified: false,
    otp, // Save OTP temporarily
  };

  users.push(newUser);
  saveUsers(users);

  // Simulate sending email for demonstration purposes
  console.log(`[SIMULATED EMAIL] OTP for ${userData.email} is: ${otp}`);

  return { 
    success: true, 
    message: 'Signup successful. Please verify your email with the OTP sent.', 
    user: newUser,
    otp // Returning OTP for easy testing purposes on the frontend
  };
};

export const loginUser = (email, password) => {
  const users = getUsers();
  const user = users.find(u => u.email === email);

  if (!user) {
    return { success: false, message: 'User not found.' };
  }

  if (user.password !== password) {
    return { success: false, message: 'Incorrect password.' };
  }

  if (!user.verified) {
    return { success: false, message: 'Please verify your email before logging in.' };
  }

  // Set active session
  localStorage.setItem('hotel_active_user', JSON.stringify(user));

  return { success: true, message: 'Login successful.', user };
};

export const logoutUser = () => {
  localStorage.removeItem('hotel_active_user');
};

export const getActiveUser = () => {
  const activeUser = localStorage.getItem('hotel_active_user');
  return activeUser ? JSON.parse(activeUser) : null;
};

export const verifyEmail = (email, otp) => {
  const users = getUsers();
  const index = users.findIndex(u => u.email === email);

  if (index === -1) {
    return { success: false, message: 'Email not found.' };
  }

  if (users[index].verified) {
    return { success: false, message: 'Email already verified.' };
  }

  // Check OTP
  if (users[index].otp !== otp) {
    return { success: false, message: 'Invalid OTP. Please try again.' };
  }

  // Update verified status and clear OTP
  users[index].verified = true;
  delete users[index].otp;
  saveUsers(users);

  return { success: true, message: 'Email verified successfully! You can now log in.' };
};

export const resetPassword = (email, newPassword) => {
  const users = getUsers();
  const index = users.findIndex(u => u.email === email);

  if (index === -1) {
    return { success: false, message: 'Email not found.' };
  }

  users[index].password = newPassword;
  saveUsers(users);

  return { success: true, message: 'Password reset successful.' };
};
