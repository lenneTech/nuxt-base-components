/**
 * Placeholder for the project's authentication: every function returns without contacting anything.
 * Replace each body with the project's own call.
 */
export function useAuthentication() {
  /**
   * Sign in user
   * @param _input
   */
  async function signIn(_input: { email: string; password: string }) {
    return { data: null, error: null };
  }

  /**
   * Sign up user
   * @param _input
   */
  async function signUp(_input: { email: string; password: string }) {
    return { data: null, error: null };
  }

  async function sendResetPasswordMail(_email: string) {
    return { data: null, error: null };
  }

  async function checkToken(_token: string) {
    // Replace with the project's own call.
  }

  async function resetPassword(_token: string, _password: string) {
    // Replace with the project's own call.
  }

  function signInViaGoogle() {
    // Replace with the project's own call.
  }

  function signInViaApple() {
    // Replace with the project's own call.
  }

  function signUpViaGoogle() {
    // Replace with the project's own call.
  }

  function signUpViaApple() {
    // Replace with the project's own call.
  }

  return {
    checkToken,
    resetPassword,
    sendResetPasswordMail,
    signIn,
    signInViaApple,
    signInViaGoogle,
    signUp,
    signUpViaApple,
    signUpViaGoogle,
  };
}
