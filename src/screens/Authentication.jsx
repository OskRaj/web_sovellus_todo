import { Link, useNavigate } from "react-router-dom"
import { useUser } from "../context/useUser"

export const AuthenticationMode = Object.freeze({
    SignIn: 'Login',
    SignUp: 'SignUp'
})

export default function Authentication({ authenticationMode }) {
    const { user, setUser, signUp, signIn } = useUser()
    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()
        const signFunction = authenticationMode === AuthenticationMode.SignUp ? signUp : signIn
        try {
            await signFunction()
            // after sign up, send user to sign in; after sign in, go to app
            navigate(authenticationMode === AuthenticationMode.SignUp ? '/signin' : '/')
        } catch (error) {
            // show a helpful message if available
            const message = error?.response?.data || error?.message || String(error)
            alert(message)
        }
    }

    return (
        <div>
            <h3>{authenticationMode === AuthenticationMode.SignIn ? 'Sign in' : 'Sign up'}</h3>
            <form onSubmit={handleSubmit}>
                <label>Email</label>
                <input
                    placeholder='Email'
                    value={user.email}
                    onChange={e => setUser({ ...user, email: e.target.value })}
                />

                <label>Password</label>
                <input
                    placeholder='Password'
                    type='password'
                    value={user.password}
                    onChange={e => setUser({ ...user, password: e.target.value })}
                />

                <button type='submit'>{authenticationMode === AuthenticationMode.SignIn ? 'Login' : 'Submit'}</button>

                <Link to={authenticationMode === AuthenticationMode.SignIn ? '/signup' : '/signin'}>
                    {authenticationMode === AuthenticationMode.SignIn ? 'No account? Sign up' : 'Already signed up? Sign in'}
                </Link>
            </form>
        </div>
    )
}
