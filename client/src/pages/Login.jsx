
import { Link } from 'react-router-dom';
import Input from '../components/Input';
import Button from '../components/Button';

function Login() {
    return (
        <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4">
            <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">

                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-violet-600">
                        Sweety
                    </h1>
                    <p className="text-slate-500 mt-2">
                        Welcome back! Login to your account
                    </p>
                </div>


                <form className="space-y-5">
                    <Input
                        label="Email Address"
                        name="email"
                        type="email"
                        placeholder="Enter your email"
                        required
                    />

                    <Input
                        label="Password"
                        name="password"
                        type="password"
                        placeholder="Enter your password"
                        required
                    />

                    <Button type="submit">
                        Login
                    </Button>
                </form>


                <p className="text-center text-sm text-slate-500 mt-6">
                    Don't have an account?{' '}
                    <Link to="/signup" className="text-violet-600 font-semibold">
                        Sign up
                    </Link>
                </p>

            </div>
        </div>
    );
}

export default Login;
