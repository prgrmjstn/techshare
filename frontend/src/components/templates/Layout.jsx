import { Link } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext.jsx'

export default function Layout({ children }) {
  const { user, login, logout } = useAuth()

  return (
    <>
      <header>
        <h1>TechShare</h1>
        {user ? (
          <>
            <p>ようこそ、{user.name}さん</p>
            <Link to="/create">記事を書く</Link>{' '}
            <button type="button" onClick={logout}>ログアウト</button>
          </>
        ) : (
          <button type="button" onClick={login}>ログイン</button>
        )}
      </header>
      <main>{children}</main>
    </>
  )
}