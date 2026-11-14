import type { AuthPage } from '@/lib/cms/types'

export const authPage: AuthPage = {
  seo: {
    title: 'Log In',
    description: 'Log in to GALVA.AI or create an account to start using the electroplating assistant.',
  },
  signIn: {
    heading: 'Sign In',
    submitLabel: 'Log In',
    switchPrompt: "Don't have an account?",
    switchLabel: 'Sign Up',
  },
  signUp: {
    heading: 'Create Account',
    submitLabel: 'Sign Up',
    switchPrompt: 'Already have an account?',
    switchLabel: 'Log In',
  },
  fields: {
    email: 'Email',
    password: 'Password',
    confirmPassword: 'Confirm Password',
  },
  googleLabel: 'Continue with Google',
  forgotPasswordLabel: 'Forgot Password?',
  termsLabel: 'I accept the Terms & Conditions',
  backHomeLabel: 'Back to Home',
}
