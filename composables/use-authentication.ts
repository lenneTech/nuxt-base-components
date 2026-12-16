/**
 * Result shape the auth blocks read: `data` is set on success, `error` explains a failure.
 */
export interface AuthResult<TError = { message: string }> {
  data: unknown;
  error: null | TError;
}

/**
 * Placeholder for the project's authentication: every function returns without contacting anything.
 * Replace each body with the project's own call; the return types are the contract the blocks rely on.
 */
export function useAuthentication() {
  /**
   * Sign in user
   * @param _input
   */
  async function signIn(_input: { email: string; password: string }): Promise<AuthResult> {
    return { data: null, error: null };
  }

  /**
   * Sign up user
   * @param _input
   */
  async function signUp(_input: { email: string; password: string }): Promise<AuthResult> {
    return { data: null, error: null };
  }

  async function sendResetPasswordMail(_email: string): Promise<AuthResult<string>> {
    return { data: null, error: null };
  }

  async function checkToken(_token: string): Promise<boolean> {
    // Replace with the project's own call.
    return false;
  }

  /** Resolves to true once the new password is set. */
  async function resetPassword(_token: string, _password: string): Promise<boolean> {
    // Replace with the project's own call.
    return false;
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
