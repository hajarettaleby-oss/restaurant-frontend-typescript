// OAuth Authentication Service
// This service handles authentication with Google and Facebook

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  provider: "google" | "facebook" | "email";
}

// Google OAuth Configuration
const GOOGLE_CLIENT_ID =
  process.env.REACT_APP_GOOGLE_CLIENT_ID ||
  "YOUR_GOOGLE_CLIENT_ID_HERE";

// Facebook OAuth Configuration
const FACEBOOK_APP_ID =
  process.env.REACT_APP_FACEBOOK_APP_ID ||
  "YOUR_FACEBOOK_APP_ID_HERE";

// Mock user for demo purposes
const mockGoogleUser: AuthUser = {
  id: "google_123456",
  name: "John Doe",
  email: "john@example.com",
  avatar: "https://via.placeholder.com/40",
  provider: "google",
};

const mockFacebookUser: AuthUser = {
  id: "facebook_789012",
  name: "Jane Smith",
  email: "jane@example.com",
  avatar: "https://via.placeholder.com/40",
  provider: "facebook",
};

// Google Login Handler
export const handleGoogleLogin = async (): Promise<AuthUser | null> => {
  try {
    // Check if Google API is loaded
    if (typeof window !== "undefined" && (window as any).google) {
      console.log("Google Sign-In available");
      // In a real implementation, you would use Google Sign-In SDK
      // For now, we'll use a mock implementation
      
      // Simulate Google Sign-In flow
      const result = await simulateGoogleAuth();
      return result;
    } else {
      console.log("Google Sign-In SDK not loaded");
      // Fallback: Show a demo message
      alert(
        "Google Sign-In is being configured. For now, using demo credentials.\n\nIn production, configure:\n1. Create OAuth 2.0 credentials in Google Cloud Console\n2. Add REACT_APP_GOOGLE_CLIENT_ID to .env\n3. Initialize Google Sign-In SDK"
      );
      return mockGoogleUser;
    }
  } catch (error) {
    console.error("Google login error:", error);
    return null;
  }
};

// Facebook Login Handler
export const handleFacebookLogin = async (): Promise<AuthUser | null> => {
  try {
    // Check if Facebook SDK is loaded
    if (typeof window !== "undefined" && (window as any).FB) {
      console.log("Facebook SDK available");
      // In a real implementation, you would use Facebook SDK
      // For now, we'll use a mock implementation
      
      // Simulate Facebook Login flow
      const result = await simulateFacebookAuth();
      return result;
    } else {
      console.log("Facebook SDK not loaded");
      // Fallback: Show a demo message
      alert(
        "Facebook Login is being configured. For now, using demo credentials.\n\nIn production, configure:\n1. Create a Facebook App in Meta Developer Console\n2. Add REACT_APP_FACEBOOK_APP_ID to .env\n3. Initialize Facebook SDK"
      );
      return mockFacebookUser;
    }
  } catch (error) {
    console.error("Facebook login error:", error);
    return null;
  }
};

// Simulate Google Authentication
const simulateGoogleAuth = async (): Promise<AuthUser> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockGoogleUser);
    }, 1000);
  });
};

// Simulate Facebook Authentication
const simulateFacebookAuth = async (): Promise<AuthUser> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockFacebookUser);
    }, 1000);
  });
};

// Store user session
export const setUserSession = (user: AuthUser) => {
  localStorage.setItem("authUser", JSON.stringify(user));
  localStorage.setItem("authToken", `token_${user.id}_${Date.now()}`);
};

// Get user session
export const getUserSession = (): AuthUser | null => {
  const user = localStorage.getItem("authUser");
  return user ? JSON.parse(user) : null;
};

// Clear user session
export const clearUserSession = () => {
  localStorage.removeItem("authUser");
  localStorage.removeItem("authToken");
};

// Check if user is authenticated
export const isAuthenticated = (): boolean => {
  return localStorage.getItem("authToken") !== null;
};
