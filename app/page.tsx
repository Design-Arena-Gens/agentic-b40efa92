'use client';

import { useUser } from '@auth0/nextjs-auth0/client';

export default function Home() {
  const { user, error, isLoading } = useUser();

  if (isLoading) {
    return (
      <div className="container">
        <div className="card">
          <h1 className="title">Loading...</h1>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container">
        <div className="card">
          <h1 className="title">Error</h1>
          <p className="subtitle">{error.message}</p>
        </div>
      </div>
    );
  }

  if (user) {
    return (
      <div className="container">
        <div className="card">
          <h1 className="title">Welcome Back! 👋</h1>
          <div className="status">✓ Authenticated</div>

          <div className="user-info">
            {user.picture && (
              <img
                src={user.picture}
                alt={user.name || 'User'}
                className="user-avatar"
              />
            )}
            <div className="user-name">{user.name}</div>
            <div className="user-email">{user.email}</div>
          </div>

          <a href="/api/auth/logout" className="button button-secondary">
            Sign Out
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="card">
        <h1 className="title">Auth0 Authentication</h1>
        <p className="subtitle">
          Secure authentication powered by Auth0
        </p>

        <a href="/api/auth/login" className="button">
          Sign In
        </a>
      </div>
    </div>
  );
}
